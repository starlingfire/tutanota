import { CiphertextWithVersionInfo, SymmetricCipherVersion, symmetricCipherVersionToUint8Array } from "./SymmetricCipherVersion.js"
import { bitArrayToUint8Array, FIXED_IV, IV_BYTE_LENGTH, SYMMETRIC_AUTHENTICATION_TAG_LENGTH_BYTES, uint8ArrayToBitArray } from "./SymmetricCipherUtils"
import { CryptoError } from "@tutao/crypto/error"
import { assertNotNull, concat } from "@tutao/utils"
import sjcl from "../../internal/sjcl"
import { hmacSha256, verifyHmacSha256, verifyHmacSha256Async } from "../Hmac"
import { SymmetricSubKeys } from "./SymmetricKeyDeriver"
import { AesKeyLength, getAndVerifyAesKeyLength } from "./AesKeyLength"
import { MacTag } from "@tutao/crypto"

/**
 * This facade provides the implementation for both encryption and decryption of AES in CBC mode. Supports 128 and 256-bit keys.
 * Depending on the cipher version the encryption is authenticated with HMAC-SHA-256.
 * SymmetricCipherFacade is responsible for handling parameters for encryption/decryption.
 */
export class AesCbcFacade {
	constructor() {}

	/**
	 * This should not be called directly! Use SymmetricCipherFacade instead
	 */
	encrypt(
		subKeys: SymmetricSubKeys,
		plainText: Uint8Array,
		mustPrependIv: boolean,
		iv: Uint8Array,
		padding: boolean,
		cipherVersion: SymmetricCipherVersion,
		skipAuthenticationEnforcement: boolean = false,
	): Uint8Array {
		this.tryToEnforceAuthentication(subKeys, cipherVersion, skipAuthenticationEnforcement)
		const cipherText = bitArrayToUint8Array(
			sjcl.mode.cbc.encrypt(new sjcl.cipher.aes(subKeys.encryptionKey), uint8ArrayToBitArray(plainText), uint8ArrayToBitArray(iv), [], padding),
		)

		let unauthenticatedCiphertext
		if (mustPrependIv) {
			//version byte is not included into authentication tag for legacy reasons
			unauthenticatedCiphertext = concat(iv, cipherText)
		} else {
			unauthenticatedCiphertext = cipherText
		}
		switch (cipherVersion) {
			case SymmetricCipherVersion.UnusedReservedUnauthenticated:
				return unauthenticatedCiphertext
			case SymmetricCipherVersion.AesCbcThenHmac: {
				const authenticationKey = assertNotNull(subKeys.authenticationKey)
				const authenticationTag = hmacSha256(authenticationKey, unauthenticatedCiphertext)
				return concat(symmetricCipherVersionToUint8Array(SymmetricCipherVersion.AesCbcThenHmac), unauthenticatedCiphertext, authenticationTag)
			}
			default:
				throw new CryptoError("unexpected cipher version " + cipherVersion)
		}
	}

	/**
	 * This should not be called directly! Use SymmetricCipherFacade instead
	 */
	decrypt(
		subKeys: SymmetricSubKeys,
		ciphertextWithVersionInfo: CiphertextWithVersionInfo,
		ivIsPrepended: boolean,
		padding: boolean,
		skipAuthenticationEnforcement: boolean = false,
	): Uint8Array {
		this.tryToEnforceAuthentication(subKeys, ciphertextWithVersionInfo.cipherVersion, skipAuthenticationEnforcement)
		let ciphertext: Uint8Array
		switch (ciphertextWithVersionInfo.cipherVersion) {
			case SymmetricCipherVersion.UnusedReservedUnauthenticated:
				ciphertext = ciphertextWithVersionInfo.ciphertext
				break
			case SymmetricCipherVersion.AesCbcThenHmac: {
				const authenticationKey = assertNotNull(subKeys.authenticationKey)
				let providedMacBytes
				;({ ciphertext, providedMacBytes } = this.extractMacAndCiphertext(ciphertextWithVersionInfo.ciphertext))
				verifyHmacSha256(authenticationKey, ciphertext, providedMacBytes)
				break
			}
			default:
				throw new Error("unexpected cipher version " + ciphertextWithVersionInfo.cipherVersion)
		}
		let { iv, aesCbcCiphertext } = this.getIvAndCiphertext(ivIsPrepended, ciphertext)
		try {
			return bitArrayToUint8Array(
				sjcl.mode.cbc.decrypt(
					new sjcl.cipher.aes(subKeys.encryptionKey),
					uint8ArrayToBitArray(aesCbcCiphertext),
					uint8ArrayToBitArray(iv),
					[],
					padding,
				),
			)
		} catch (e) {
			throw new CryptoError("aes decryption failed", e as Error)
		}
	}

	async decryptAsync(
		subKeys: SymmetricSubKeys,
		cipherText: Uint8Array,
		ivIsPrepended: boolean,
		cipherVersion: SymmetricCipherVersion,
		skipAuthenticationEnforcement: boolean = false,
	): Promise<Uint8Array> {
		const subtle = crypto.subtle

		this.tryToEnforceAuthentication(subKeys, cipherVersion, skipAuthenticationEnforcement)
		let cipherTextWithoutMacAndVersionByte: Uint8Array
		switch (cipherVersion) {
			case SymmetricCipherVersion.UnusedReservedUnauthenticated:
				cipherTextWithoutMacAndVersionByte = cipherText
				break
			case SymmetricCipherVersion.AesCbcThenHmac: {
				const authenticationKey = assertNotNull(subKeys.authenticationKey)
				let providedMacBytes
				;({ cipherTextWithoutMacAndVersionByte, providedMacBytes } = this.extractMacAndCiphertext(cipherText))
				await verifyHmacSha256Async(authenticationKey, cipherTextWithoutMacAndVersionByte, providedMacBytes)
				break
			}
			default:
				throw new Error("unexpected cipher version " + cipherVersion)
		}
		let { iv, aesCbcCiphertext } = this.getIvAndCiphertext(ivIsPrepended, cipherTextWithoutMacAndVersionByte)
		try {
			const encryptionKey = await subtle.importKey("raw", bitArrayToUint8Array(subKeys.encryptionKey), "AES-CBC", false, ["decrypt"])
			return new Uint8Array(await subtle.decrypt({ name: "AES-CBC", iv }, encryptionKey, aesCbcCiphertext))
		} catch (e) {
			throw new CryptoError("aes decryption failed", e as Error)
		}
	}

	private extractMacAndCiphertext(taggedCiphertext: Uint8Array): {
		ciphertext: Uint8Array
		providedMacBytes: MacTag
	} {
		const ciphertext = taggedCiphertext.subarray(0, taggedCiphertext.length - SYMMETRIC_AUTHENTICATION_TAG_LENGTH_BYTES)
		const providedMacBytes = taggedCiphertext.subarray(taggedCiphertext.length - SYMMETRIC_AUTHENTICATION_TAG_LENGTH_BYTES) as MacTag
		return { ciphertext, providedMacBytes }
	}

	private getIvAndCiphertext(ivIsPrepended: boolean, cipherTextWithoutMacAndVersionByte: Uint8Array) {
		let iv: Uint8Array
		let aesCbcCiphertext: Uint8Array
		if (ivIsPrepended) {
			iv = cipherTextWithoutMacAndVersionByte.subarray(0, IV_BYTE_LENGTH)
			aesCbcCiphertext = cipherTextWithoutMacAndVersionByte.subarray(IV_BYTE_LENGTH, cipherTextWithoutMacAndVersionByte.length)
		} else {
			iv = FIXED_IV
			aesCbcCiphertext = cipherTextWithoutMacAndVersionByte
		}
		return { iv, aesCbcCiphertext }
	}

	private tryToEnforceAuthentication(subKeys: SymmetricSubKeys, cipherVersion: SymmetricCipherVersion, skipAuthenticationEnforcement: boolean) {
		if (cipherVersion === SymmetricCipherVersion.UnusedReservedUnauthenticated) {
			// this is an unauthenticated cipher version which we only accept for certain exceptions and legacy encryption versions which are only possible for 128-bit keys
			if (skipAuthenticationEnforcement) {
				// we accept unauthenticated decryption for exceptions such as the search index
				return
			} else {
				// we must enforce authentication but for legacy 128-bit keys we cannot (backward compatibility)
				const keyLength = getAndVerifyAesKeyLength(subKeys.encryptionKey)
				if (subKeys.authenticationKey != null) {
					if (getAndVerifyAesKeyLength(subKeys.authenticationKey) !== keyLength) {
						throw new CryptoError("invalid sub-keys")
					}
				}
				if (keyLength !== AesKeyLength.Aes128) {
					throw new CryptoError("key length " + keyLength + " is incompatible with cipherVersion " + cipherVersion)
				}
			}
		}
	}
}

export const AES_CBC_FACADE = new AesCbcFacade()
