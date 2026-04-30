import o, { assertThrows } from "@tutao/otest"
import { AesCbcFacade } from "@tutao/crypto/aes-cbc-facade"
import { SymmetricCipherVersion, symmetricCipherVersionToUint8Array } from "@tutao/crypto/symmetric-cipher-version"
import {
	AuthenticationEnforcement,
	InitializationVectorVariant,
	MissingSessionKey,
	PaddingStandard,
	ParsedCiphertextAead,
	ParsedCiphertextAesCbc,
	parseVersionedCiphertext,
	SymmetricCipherFacade,
	ValueDecryptor,
} from "@tutao/crypto/symmetric-cipher-facade"
import { matchers, object, verify, when } from "testdouble"
import {
	AeadFacade,
	Aes128Key,
	Aes256Key,
	aes256RandomKey,
	AesCbcThenHmacSubKeys,
	FIXED_INITIALIZATION_VECTOR,
	InitializationVector,
	keyToUint8Array,
	MacTag,
	SymmetricKeyDeriver,
} from "@tutao/crypto"
import { _aes128RandomKey } from "./AesTest.js"
import { concat, KeyVersion, stringToUtf8Uint8Array } from "@tutao/utils"
import { CryptoError } from "@tutao/crypto/error"
import { AeadWithGroupKeySubKeys } from "@tutao/crypto/symmetric-key-deriver"
import { KDF_NONCE_LENGTH_BYTES, validateInitializationVectorLength, validateKdfNonceLength } from "@tutao/crypto/symmetric-cipher-utils"

o.spec("SymmetricCipherFacade", function () {
	const customInitializationVector = object<InitializationVector>()

	let symmetricCipherFacade: SymmetricCipherFacade
	let aesCbcFacade: AesCbcFacade
	let aeadFacade: AeadFacade
	let symmetricKeyDeriver: SymmetricKeyDeriver
	let aes256Key: Aes256Key
	let plainText: Uint8Array
	let aes128Key: Aes128Key
	let keyToEncrypt_128: Aes128Key
	let keyToEncrypt_256: Aes256Key
	let aes128SubKeys: AesCbcThenHmacSubKeys
	let aes256SubKeys: AesCbcThenHmacSubKeys
	let aeadGroupKey256SubKeys: AeadWithGroupKeySubKeys
	let macTag: MacTag
	let initializationVector: InitializationVector
	o.beforeEach(function () {
		aesCbcFacade = object()
		aeadFacade = object()
		symmetricKeyDeriver = object()
		symmetricCipherFacade = new SymmetricCipherFacade(aesCbcFacade, aeadFacade, symmetricKeyDeriver)
		aes256Key = aes256RandomKey()
		aes128Key = _aes128RandomKey()
		aes128SubKeys = { cipherVersion: SymmetricCipherVersion.AesCbcThenHmac, encryptionKey: _aes128RandomKey(), authenticationKey: _aes128RandomKey() }
		aes256SubKeys = { cipherVersion: SymmetricCipherVersion.AesCbcThenHmac, encryptionKey: aes256RandomKey(), authenticationKey: aes256RandomKey() }
		aeadGroupKey256SubKeys = {
			cipherVersion: SymmetricCipherVersion.AeadWithGroupKey,
			groupKeyVersion: 0,
			encryptionKey: aes256RandomKey(),
			authenticationKey: aes256RandomKey(),
		}
		when(symmetricKeyDeriver.deriveSubKeys(aes128Key, matchers.anything())).thenReturn(aes128SubKeys)
		when(symmetricKeyDeriver.deriveSubKeys(aes256Key, matchers.anything())).thenReturn(aes256SubKeys)
		plainText = keyToUint8Array(aes256RandomKey()) // just 32 random bytes
		keyToEncrypt_128 = _aes128RandomKey()
		keyToEncrypt_256 = aes256RandomKey()
		macTag = new Uint8Array(32) as MacTag
		initializationVector = validateInitializationVectorLength(new Uint8Array(16))
	})
	o.spec("Encrypt/decrypt bytes", function () {
		o("encryptBytes", function () {
			symmetricCipherFacade.encryptBytes(aes256Key, plainText)
			verify(
				aesCbcFacade.encrypt(
					aes256SubKeys,
					plainText,
					InitializationVectorVariant.Random,
					matchers.anything(),
					PaddingStandard.Pkcs5,
					SymmetricCipherVersion.AesCbcThenHmac,
					AuthenticationEnforcement.Strict,
				),
			)
		})
		o("encryptBytesDeprecatedUnauthenticated", function () {
			symmetricCipherFacade.encryptBytesDeprecatedUnauthenticated(aes256Key, plainText)
			verify(
				aesCbcFacade.encrypt(
					aes256SubKeys,
					plainText,
					InitializationVectorVariant.Random,
					matchers.anything(),
					PaddingStandard.Pkcs5,
					SymmetricCipherVersion.UnusedReservedUnauthenticated,
					AuthenticationEnforcement.Relaxed,
				),
			)
		})
		o("encryptBytesDeprecatedCustomIv", function () {
			symmetricCipherFacade.encryptBytesDeprecatedCustomIv(aes256Key, plainText, customInitializationVector)
			verify(
				aesCbcFacade.encrypt(
					aes256SubKeys,
					plainText,
					InitializationVectorVariant.Random,
					customInitializationVector,
					PaddingStandard.Pkcs5,
					SymmetricCipherVersion.AesCbcThenHmac,
				),
			)
		})
		o("encryptBytesDeprecatedUnauthenticatedCustomIv", function () {
			symmetricCipherFacade.encryptBytesDeprecatedUnauthenticatedCustomIv(aes256Key, plainText, customInitializationVector)
			verify(
				aesCbcFacade.encrypt(
					aes256SubKeys,
					plainText,
					InitializationVectorVariant.Random,
					customInitializationVector,
					PaddingStandard.Pkcs5,
					SymmetricCipherVersion.UnusedReservedUnauthenticated,
					AuthenticationEnforcement.Relaxed,
				),
			)
		})
		o("decryptBytes 128", function () {
			const parsedCiphertext: ParsedCiphertextAesCbc = {
				cipherVersion: SymmetricCipherVersion.AesCbcThenHmac,
				initializationVector,
				ciphertext: new Uint8Array([1, 2]),
				macTag,
				initializationVectorVariant: InitializationVectorVariant.Random,
			}
			const ciphertext = concat(
				symmetricCipherVersionToUint8Array(parsedCiphertext.cipherVersion),
				initializationVector,
				parsedCiphertext.ciphertext,
				macTag,
			)
			when(aesCbcFacade.decrypt(aes128SubKeys, parsedCiphertext, PaddingStandard.Pkcs5, AuthenticationEnforcement.Strict)).thenReturn(plainText)
			const decryptedBytes = symmetricCipherFacade.decryptBytes(aes128Key, ciphertext)
			o(decryptedBytes).equals(plainText)
		})
		o("decryptBytes 128 no mac", function () {
			const parsedCiphertext: ParsedCiphertextAesCbc = {
				cipherVersion: SymmetricCipherVersion.UnusedReservedUnauthenticated,
				initializationVector,
				ciphertext: new Uint8Array([1, 2]),
				initializationVectorVariant: InitializationVectorVariant.Random,
			}
			const ciphertext = concat(symmetricCipherVersionToUint8Array(parsedCiphertext.cipherVersion), initializationVector, parsedCiphertext.ciphertext)
			when(aesCbcFacade.decrypt(aes128SubKeys, parsedCiphertext, PaddingStandard.Pkcs5, AuthenticationEnforcement.Strict)).thenReturn(plainText)
			const decryptedBytes = symmetricCipherFacade.decryptBytes(aes128Key, ciphertext)
			o(decryptedBytes).equals(plainText)
		})
		o("decryptBytes 256", function () {
			const parsedCiphertext: ParsedCiphertextAesCbc = {
				cipherVersion: SymmetricCipherVersion.AesCbcThenHmac,
				initializationVector,
				ciphertext: new Uint8Array([1, 2]),
				macTag,
				initializationVectorVariant: InitializationVectorVariant.Random,
			}
			const ciphertext = concat(
				symmetricCipherVersionToUint8Array(parsedCiphertext.cipherVersion),
				initializationVector,
				parsedCiphertext.ciphertext,
				macTag,
			)
			when(aesCbcFacade.decrypt(aes256SubKeys, parsedCiphertext, PaddingStandard.Pkcs5, AuthenticationEnforcement.Strict)).thenReturn(plainText)
			const decryptedBytes = symmetricCipherFacade.decryptBytes(aes256Key, ciphertext)
			o(decryptedBytes).equals(plainText)
		})
		o("decryptBytesDeprecatedUnauthenticated 256 no mac succeeds", async function () {
			const parsedCiphertext: ParsedCiphertextAesCbc = {
				cipherVersion: SymmetricCipherVersion.UnusedReservedUnauthenticated,
				initializationVector,
				ciphertext: new Uint8Array([1, 2]),
				initializationVectorVariant: InitializationVectorVariant.Random,
			}
			const ciphertext = concat(symmetricCipherVersionToUint8Array(parsedCiphertext.cipherVersion), initializationVector, parsedCiphertext.ciphertext)
			when(aesCbcFacade.decrypt(aes256SubKeys, parsedCiphertext, PaddingStandard.Pkcs5, AuthenticationEnforcement.Relaxed)).thenReturn(plainText)
			const decryptedBytes = symmetricCipherFacade.decryptBytesDeprecatedUnauthenticated(aes256Key, ciphertext)
			o(decryptedBytes).equals(plainText)
		})
	})
	o.spec("Encrypt/Decrypt key", function () {
		o("encryptKey 128", function () {
			symmetricCipherFacade.encryptKey(aes128Key, keyToEncrypt_128)
			verify(
				aesCbcFacade.encrypt(
					aes128SubKeys,
					keyToUint8Array(keyToEncrypt_128),
					InitializationVectorVariant.Fixed,
					FIXED_INITIALIZATION_VECTOR,
					PaddingStandard.None,
					SymmetricCipherVersion.UnusedReservedUnauthenticated,
					AuthenticationEnforcement.Strict,
				),
			)
		})
		o("decryptKey 128", function () {
			// we never encrypted keys with aes 128-bit keys as encryption key with a mac. so no additional test needed
			const parsedCiphertext: ParsedCiphertextAesCbc = {
				cipherVersion: SymmetricCipherVersion.UnusedReservedUnauthenticated,
				initializationVector: FIXED_INITIALIZATION_VECTOR,
				ciphertext: new Uint8Array([1, 2]),
				initializationVectorVariant: InitializationVectorVariant.Fixed,
			}
			const ciphertext = concat(symmetricCipherVersionToUint8Array(parsedCiphertext.cipherVersion), parsedCiphertext.ciphertext)
			when(aesCbcFacade.decrypt(aes128SubKeys, parsedCiphertext, PaddingStandard.None, AuthenticationEnforcement.Strict)).thenReturn(
				keyToUint8Array(keyToEncrypt_128),
			)
			const decryptedKey = symmetricCipherFacade.decryptKey(aes128Key, ciphertext)
			o(decryptedKey).deepEquals(keyToEncrypt_128)
		})
		o("encryptKey 256", function () {
			symmetricCipherFacade.encryptKey(aes256Key, keyToEncrypt_256)
			verify(
				aesCbcFacade.encrypt(
					aes256SubKeys,
					keyToUint8Array(keyToEncrypt_256),
					InitializationVectorVariant.Random,
					matchers.anything(),
					PaddingStandard.None,
					SymmetricCipherVersion.AesCbcThenHmac,
					AuthenticationEnforcement.Strict,
				),
			)
		})
		o("decryptKey 256", function () {
			const parsedCiphertext: ParsedCiphertextAesCbc = {
				cipherVersion: SymmetricCipherVersion.AesCbcThenHmac,
				initializationVector,
				ciphertext: new Uint8Array([1, 2]),
				macTag,
				initializationVectorVariant: InitializationVectorVariant.Random,
			}
			const ciphertext = concat(
				symmetricCipherVersionToUint8Array(parsedCiphertext.cipherVersion),
				initializationVector,
				parsedCiphertext.ciphertext,
				macTag,
			)
			when(aesCbcFacade.decrypt(aes256SubKeys, parsedCiphertext, PaddingStandard.None, AuthenticationEnforcement.Strict)).thenReturn(
				keyToUint8Array(keyToEncrypt_256),
			)
			const decryptedKey = symmetricCipherFacade.decryptKey(aes256Key, ciphertext)
			o(decryptedKey).deepEquals(keyToEncrypt_256)
		})
		o("decryptKeyDeprecatedUnauthenticated 256 no mac succeeds", function () {
			const parsedCiphertext: ParsedCiphertextAesCbc = {
				cipherVersion: SymmetricCipherVersion.UnusedReservedUnauthenticated,
				initializationVector,
				ciphertext: new Uint8Array([1, 2]),
				initializationVectorVariant: InitializationVectorVariant.Random,
			}
			const ciphertext = concat(symmetricCipherVersionToUint8Array(parsedCiphertext.cipherVersion), initializationVector, parsedCiphertext.ciphertext)

			when(aesCbcFacade.decrypt(aes256SubKeys, parsedCiphertext, PaddingStandard.None, AuthenticationEnforcement.Relaxed)).thenReturn(
				keyToUint8Array(keyToEncrypt_256),
			)
			const decryptedKey = symmetricCipherFacade.decryptKeyDeprecatedUnauthenticated(aes256Key, ciphertext)
			o(decryptedKey).deepEquals(keyToEncrypt_256)
		})
		o("decryptKeyDeprecatedUnauthenticatedFixedIv 256 no mac and no initialization vector (fixed) succeeds", function () {
			const parsedCiphertext: ParsedCiphertextAesCbc = {
				cipherVersion: SymmetricCipherVersion.UnusedReservedUnauthenticated,
				initializationVector: FIXED_INITIALIZATION_VECTOR,
				ciphertext: new Uint8Array([1, 2]),
				initializationVectorVariant: InitializationVectorVariant.Fixed,
			}
			when(aesCbcFacade.decrypt(aes256SubKeys, parsedCiphertext, PaddingStandard.None, AuthenticationEnforcement.Relaxed)).thenReturn(
				keyToUint8Array(keyToEncrypt_256),
			)
			const decryptedKey = symmetricCipherFacade.decryptKeyDeprecatedUnauthenticatedFixedIv(aes256Key, parsedCiphertext.ciphertext)
			o(decryptedKey).deepEquals(keyToEncrypt_256)
		})
	})
	o.spec("ValueDecryptor", () => {
		o.test("AesCbc, unauthenticated with session key present", () => {
			const instanceDecryptor = symmetricCipherFacade.getInstanceDecryptor(aes256Key, null, "")
			const parsedCiphertext: ParsedCiphertextAesCbc = {
				cipherVersion: SymmetricCipherVersion.UnusedReservedUnauthenticated,
				initializationVector,
				ciphertext: new Uint8Array([1, 2]),
				initializationVectorVariant: InitializationVectorVariant.Random,
			}
			const ciphertext = concat(symmetricCipherVersionToUint8Array(parsedCiphertext.cipherVersion), initializationVector, parsedCiphertext.ciphertext)
			const valueDecryptor = instanceDecryptor.getValueDecryptor(ciphertext, "") as ValueDecryptor
			o.check(valueDecryptor.requiredGroupKeyVersion).equals("none")
			valueDecryptor.getValue(null)
			const plaintext = stringToUtf8Uint8Array("AesCbc with session key present plaintext")

			when(aesCbcFacade.decrypt(matchers.anything(), parsedCiphertext, PaddingStandard.Pkcs5)).thenReturn(plaintext)
			o.check(valueDecryptor.getValue(aes256Key)).equals(plaintext)
		})
		o.test("AesCbcThenHmac, with session key present", () => {
			const instanceDecryptor = symmetricCipherFacade.getInstanceDecryptor(aes256Key, null, "")
			const parsedCiphertext: ParsedCiphertextAesCbc = {
				cipherVersion: SymmetricCipherVersion.AesCbcThenHmac,
				initializationVector,
				ciphertext: new Uint8Array([1, 2]),
				macTag,
				initializationVectorVariant: InitializationVectorVariant.Random,
			}
			const ciphertext = concat(
				symmetricCipherVersionToUint8Array(parsedCiphertext.cipherVersion),
				initializationVector,
				parsedCiphertext.ciphertext,
				macTag,
			)
			const valueDecryptor = instanceDecryptor.getValueDecryptor(ciphertext, "") as ValueDecryptor
			o.check(valueDecryptor.requiredGroupKeyVersion).equals("none")
			valueDecryptor.getValue(null)
			const plaintext = stringToUtf8Uint8Array("AesCbc with session key present plaintext")

			when(aesCbcFacade.decrypt(matchers.anything(), parsedCiphertext, PaddingStandard.Pkcs5)).thenReturn(plaintext)
			o.check(valueDecryptor.getValue(aes256Key)).equals(plaintext)
		})

		o.test("AesCbc with session key missing", () => {
			for (const cipherVersion of [SymmetricCipherVersion.UnusedReservedUnauthenticated, SymmetricCipherVersion.AesCbcThenHmac]) {
				const instanceDecryptor = symmetricCipherFacade.getInstanceDecryptor(null, null, "")
				const ciphertext = concat(Uint8Array.of(cipherVersion), initializationVector, macTag)
				const valueDecryptor = instanceDecryptor.getValueDecryptor(ciphertext, "")
				o.check(valueDecryptor).equals(MissingSessionKey)
			}
		})
		o.test("AeadWithGroupKey", async () => {
			const kdfNonce = validateKdfNonceLength(new Uint8Array(KDF_NONCE_LENGTH_BYTES))
			const instanceDecryptor = symmetricCipherFacade.getInstanceDecryptor(null, kdfNonce, "")
			const keyVersionLengthByte = 0
			const groupKeyVersion = 0
			const ciphertext = new Uint8Array()
			const versionedCiphertext = concat(
				Uint8Array.of(SymmetricCipherVersion.AeadWithGroupKey, keyVersionLengthByte, groupKeyVersion),
				initializationVector,
				ciphertext,
				macTag,
			)
			const parsedCiphertext = parseVersionedCiphertext(versionedCiphertext) as ParsedCiphertextAead
			const valueDecryptor = instanceDecryptor.getValueDecryptor(versionedCiphertext, "") as ValueDecryptor
			o.check(valueDecryptor.requiredGroupKeyVersion).equals(groupKeyVersion)
			await assertThrows(CryptoError, async () => valueDecryptor.getValue(null))
			const plaintext = stringToUtf8Uint8Array("AeadWithGroupKey plaintext")
			when(aeadFacade.decrypt(matchers.anything(), parsedCiphertext, matchers.anything())).thenReturn(plaintext)
			o.check(valueDecryptor.getValue(aes256Key)).equals(plaintext)
		})
		o.test("AeadWithSessionKey with session key present", () => {
			const instanceDecryptor = symmetricCipherFacade.getInstanceDecryptor(aes256Key, null, "")
			const cipherVersion = SymmetricCipherVersion.AeadWithSessionKey
			const ciphertext = new Uint8Array()
			const versionedCiphertext = concat(Uint8Array.of(cipherVersion), initializationVector, ciphertext, macTag)
			const parsedCiphertext = parseVersionedCiphertext(versionedCiphertext) as ParsedCiphertextAead
			const valueDecryptor = instanceDecryptor.getValueDecryptor(versionedCiphertext, "") as ValueDecryptor
			o.check(valueDecryptor.requiredGroupKeyVersion).equals("none")
			valueDecryptor.getValue(null)
			const plaintext = stringToUtf8Uint8Array("AeadWithSessionKey with session key present plaintext")
			when(aeadFacade.decrypt(matchers.anything(), parsedCiphertext, matchers.anything())).thenReturn(plaintext)
			o.check(valueDecryptor.getValue(aes256Key)).equals(plaintext)
		})
		o.test("AeadWithSessionKey with session key missing", () => {
			const instanceDecryptor = symmetricCipherFacade.getInstanceDecryptor(null, null, "")
			const cipherVersion = SymmetricCipherVersion.AeadWithSessionKey
			const ciphertext = new Uint8Array()
			const versionedCiphertext = concat(Uint8Array.of(cipherVersion), initializationVector, ciphertext, macTag)
			const valueDecryptor = instanceDecryptor.getValueDecryptor(versionedCiphertext, "")
			o.check(valueDecryptor).equals(MissingSessionKey)
		})
	})
	o.spec("InstanceDecryptor", () => {
		o.test("Aes sub-keys get cached", () => {
			const cipherVersion = SymmetricCipherVersion.AesCbcThenHmac
			const differentAes256Key = aes256RandomKey()
			when(symmetricKeyDeriver.deriveSubKeys(differentAes256Key, cipherVersion)).thenReturn(aes256SubKeys)
			const instanceDecryptor = symmetricCipherFacade.getInstanceDecryptor(differentAes256Key, null, "")
			const ciphertext = new Uint8Array()
			const versionedCiphertext = concat(Uint8Array.of(cipherVersion), initializationVector, ciphertext, macTag)
			const firstValueDecryptor = instanceDecryptor.getValueDecryptor(versionedCiphertext, "") as ValueDecryptor
			verify(symmetricKeyDeriver.deriveSubKeys(differentAes256Key, cipherVersion), { times: 0 })
			firstValueDecryptor.getValue(differentAes256Key)
			verify(symmetricKeyDeriver.deriveSubKeys(differentAes256Key, cipherVersion), { times: 1 })
			o.check(instanceDecryptor["instanceAesSubKeyCache"].get({ cipherVersion: cipherVersion, aesKey: differentAes256Key })).equals(aes256SubKeys)
			const secondValueDecryptor = instanceDecryptor.getValueDecryptor(versionedCiphertext, "") as ValueDecryptor
			secondValueDecryptor.getValue(differentAes256Key)
			verify(symmetricKeyDeriver.deriveSubKeys(differentAes256Key, cipherVersion), { times: 1 })
		})
		o.test("Aead sub-keys get cached", () => {
			const differentAes256Key = aes256RandomKey()
			const groupKeyVersion = 42 as KeyVersion
			const versionedDifferentAes256Key = { object: differentAes256Key, version: groupKeyVersion }
			const kdfNonce = validateKdfNonceLength(new Uint8Array(KDF_NONCE_LENGTH_BYTES))
			when(symmetricKeyDeriver.deriveSubKeysAeadFromGroupKey(versionedDifferentAes256Key, kdfNonce, matchers.anything())).thenReturn(
				aeadGroupKey256SubKeys,
			)
			const instanceDecryptor = symmetricCipherFacade.getInstanceDecryptor(null, kdfNonce, "")
			const keyVersionLengthByte = 0
			const cipherVersion = SymmetricCipherVersion.AeadWithGroupKey
			const ciphertext = new Uint8Array()
			const versionedCiphertext = concat(Uint8Array.of(cipherVersion, keyVersionLengthByte, groupKeyVersion), initializationVector, ciphertext, macTag)
			const firstValueDecryptor = instanceDecryptor.getValueDecryptor(versionedCiphertext, "") as ValueDecryptor
			verify(symmetricKeyDeriver.deriveSubKeysAeadFromGroupKey(versionedDifferentAes256Key, kdfNonce, matchers.anything()), { times: 0 })
			firstValueDecryptor.getValue(differentAes256Key)
			verify(symmetricKeyDeriver.deriveSubKeysAeadFromGroupKey(versionedDifferentAes256Key, kdfNonce, matchers.anything()), { times: 1 })
			o.check(instanceDecryptor["instanceAeadSubKeyCache"].get({ cipherVersion: cipherVersion, aesKey: differentAes256Key })).equals(
				aeadGroupKey256SubKeys,
			)
			const secondValueDecryptor = instanceDecryptor.getValueDecryptor(versionedCiphertext, "") as ValueDecryptor
			secondValueDecryptor.getValue(differentAes256Key)
			verify(symmetricKeyDeriver.deriveSubKeysAeadFromGroupKey(versionedDifferentAes256Key, kdfNonce, matchers.anything()), { times: 1 })
		})
	})
})
