import {
	AesKey,
	FIXED_INITIALIZATION_VECTOR,
	generateInitializationVector,
	INITIALIZATION_VECTOR_LENGTH_BYTES,
	InitializationVector,
	KdfNonce,
	keyToUint8Array,
	SYMMETRIC_AUTHENTICATION_TAG_LENGTH_BYTES,
	SYMMETRIC_CIPHER_VERSION_PREFIX_LENGTH_BYTES,
	uint8ArrayToKey,
	validateInitializationVectorLength,
} from "./SymmetricCipherUtils.js"
import { AES_CBC_FACADE, AesCbcFacade } from "./AesCbcFacade.js"
import { SymmetricAeadCipherVersion, SymmetricAesCipherVersion, SymmetricCipherVersion } from "./SymmetricCipherVersion.js"
import { assertNotNull, isKeyVersion, KeyVersion, lazyMemoized, Nullable, stringToUtf8Uint8Array } from "@tutao/utils"
import { AesKeyLength, getAndVerifyAesKeyLength } from "./AesKeyLength"
import { AEAD_FACADE, AeadFacade } from "./AeadFacade.js"
import { AeadSubKeys, AesCbcThenHmacSubKeys, AesSubKeys, SYMMETRIC_KEY_DERIVER, SymmetricKeyDeriver, SymmetricSubKeys } from "./SymmetricKeyDeriver.js"
import { DomainSeparator, MacTag, UNIT_SEPARATOR_CHAR } from "../../misc/Constants.js"
import { CryptoError } from "../../error.js"
import { ClientTypeModel } from "@tutao/typerefs"
import { VersionedKey } from "../../CryptoWrapper"

export const AEAD_ATTRIBUTE_ON_UNAUTHENTICATED_INSTANCE_GROUP_KEY_DOMAIN: DomainSeparator = `attributeEncGK${UNIT_SEPARATOR_CHAR}`
export const AEAD_ATTRIBUTE_ON_UNAUTHENTICATED_INSTANCE_SESSION_KEY_DOMAIN: DomainSeparator = `attributeEncSK${UNIT_SEPARATOR_CHAR}`
export enum SymmetricEncryptionScheme {
	AesCbc,
	Aead,
}
function createCache<K, S extends string | number | boolean, V>(serialize: (key: K) => S) {
	const map = new Map<S, V>()

	return {
		get(key: K): V | undefined {
			return map.get(serialize(key))
		},
		set(key: K, value: V): void {
			map.set(serialize(key), value)
		},
		has(key: K): boolean {
			return map.has(serialize(key))
		},
	}
}

type InstanceAesSubKeyCacheKey = {
	cipherVersion: SymmetricAesCipherVersion
	aesKey: AesKey
}

interface InstanceAesSubKeyCache {
	set: (instanceSubKeyCacheKey: InstanceAesSubKeyCacheKey, cachedKey: SymmetricSubKeys) => void
	get: (instanceSubKeyCacheKey: InstanceAesSubKeyCacheKey) => SymmetricSubKeys | undefined
	has: (instanceSubKeyCacheKey: InstanceAesSubKeyCacheKey) => boolean
}

type InstanceAeadSubKeyCacheKey = {
	cipherVersion: SymmetricAeadCipherVersion
	aesKey: AesKey
}

interface InstanceAeadSubKeyCache {
	set: (instanceSubKeyCacheKey: InstanceAeadSubKeyCacheKey, cachedKey: AeadSubKeys) => void
	get: (instanceSubKeyCacheKey: InstanceAeadSubKeyCacheKey) => AeadSubKeys | undefined
	has: (instanceSubKeyCacheKey: InstanceAeadSubKeyCacheKey) => boolean
}

function serializeInstanceSubKeyCacheKey(key: InstanceAesSubKeyCacheKey | InstanceAeadSubKeyCacheKey): string {
	return `${key.cipherVersion},[${key.aesKey.join(",")}]`
}

/**
 * Decrypts one attribute of one given instance.
 */
export interface ValueDecryptor {
	readonly requiredGroupKeyVersion: "none" | KeyVersion
	getValue(key?: Nullable<AesKey>): Uint8Array
}

class AesCbcDecryptor implements ValueDecryptor {
	readonly requiredGroupKeyVersion = "none" as const
	constructor(
		private readonly parsedCiphertext: ParsedCiphertextAesCbc,
		private readonly aesCbcFacade: AesCbcFacade,
		private readonly sessionKey: AesKey,
		private readonly instanceAesSubKeyCache: InstanceAesSubKeyCache,
		private readonly symmetricKeyDeriver: SymmetricKeyDeriver,
	) {}
	getValue(): Uint8Array {
		const instanceAesSubKeyCacheKey = {
			cipherVersion: this.parsedCiphertext.cipherVersion,
			aesKey: this.sessionKey,
		}
		let subKeys = this.instanceAesSubKeyCache.get(instanceAesSubKeyCacheKey)
		if (subKeys === undefined) {
			subKeys = this.symmetricKeyDeriver.deriveSubKeys(this.sessionKey, this.parsedCiphertext.cipherVersion)
			this.instanceAesSubKeyCache.set(instanceAesSubKeyCacheKey, subKeys)
		}
		return this.aesCbcFacade.decrypt(subKeys, this.parsedCiphertext, PaddingStandard.Pkcs5)
	}
}

class AeadWithGroupKeyDecryptor implements ValueDecryptor {
	requiredGroupKeyVersion: KeyVersion
	constructor(
		private readonly parsedCiphertext: ParsedCiphertextAeadWithGroupKey,
		private readonly aeadFacade: AeadFacade,
		private readonly kdfNonce: KdfNonce,
		private readonly globalInstanceTypeId: string,
		private readonly symmetricKeyDeriver: SymmetricKeyDeriver,
		private readonly associatedData: Uint8Array,
		private readonly instanceAeadSubKeyCache: InstanceAeadSubKeyCache,
	) {
		this.requiredGroupKeyVersion = parsedCiphertext.groupKeyVersion
	}

	getValue(key: Nullable<AesKey>): Uint8Array {
		if (key == null) {
			throw new CryptoError("AEAD decryption of failed because of a missing group key.")
		}
		const instanceAeadSubKeyCacheKey = {
			cipherVersion: SymmetricCipherVersion.AeadWithGroupKey,
			aesKey: key,
		}
		let subKeys = this.instanceAeadSubKeyCache.get(instanceAeadSubKeyCacheKey)
		if (subKeys === undefined) {
			subKeys = this.symmetricKeyDeriver.deriveSubKeysAeadFromGroupKey(
				{ object: key, version: this.parsedCiphertext.groupKeyVersion },
				this.kdfNonce,
				this.globalInstanceTypeId,
			)
			this.instanceAeadSubKeyCache.set(instanceAeadSubKeyCacheKey, subKeys)
		}
		return this.aeadFacade.decrypt(subKeys, this.parsedCiphertext, this.associatedData)
	}
}

class AeadWithSessionKeyDecryptor implements ValueDecryptor {
	readonly requiredGroupKeyVersion = "none" as const
	constructor(
		private readonly parsedCiphertext: ParsedCiphertextAeadWithSessionKey,
		private readonly aeadFacade: AeadFacade,
		private readonly sessionKey: AesKey,
		private readonly globalInstanceTypeId: string,
		private readonly symmetricKeyDeriver: SymmetricKeyDeriver,
		private readonly associatedData: Uint8Array,
		private readonly instanceAeadSubKeyCache: InstanceAeadSubKeyCache,
	) {}
	getValue(): Uint8Array {
		const instanceAeadSubKeyCacheKey = {
			cipherVersion: SymmetricCipherVersion.AeadWithSessionKey,
			aesKey: this.sessionKey,
		}
		let subKeys = this.instanceAeadSubKeyCache.get(instanceAeadSubKeyCacheKey)
		if (subKeys === undefined) {
			subKeys = this.symmetricKeyDeriver.deriveSubKeysAeadFromSessionKey(this.sessionKey, this.globalInstanceTypeId)
			this.instanceAeadSubKeyCache.set(instanceAeadSubKeyCacheKey, subKeys)
		}
		return this.aeadFacade.decrypt(subKeys, this.parsedCiphertext, this.associatedData)
	}
}

export const MissingSessionKey = "missing session key" as const
export type MissingSessionKey = typeof MissingSessionKey

export class InstanceDecryptor {
	private readonly instanceAesSubKeyCache: InstanceAesSubKeyCache = createCache(serializeInstanceSubKeyCacheKey)
	private readonly instanceAeadSubKeyCache: InstanceAeadSubKeyCache = createCache(serializeInstanceSubKeyCacheKey)

	constructor(
		private readonly sessionKey: Nullable<AesKey>,
		private readonly nullableKdfNonce: Nullable<KdfNonce>,
		private readonly globalInstanceTypeId: string,
		private readonly aesCbcFacade: AesCbcFacade,
		private readonly aeadFacade: AeadFacade,
		private readonly symmetricKeyDeriver: SymmetricKeyDeriver,
	) {}

	getValueDecryptor(versionedCiphertext: Uint8Array, fieldPath: string): ValueDecryptor | MissingSessionKey {
		const parsedCiphertext = parseVersionedCiphertext(versionedCiphertext)
		switch (parsedCiphertext.cipherVersion) {
			case SymmetricCipherVersion.UnusedReservedUnauthenticated:
			case SymmetricCipherVersion.AesCbcThenHmac: {
				if (this.sessionKey == null) {
					return MissingSessionKey
				}
				return new AesCbcDecryptor(parsedCiphertext, this.aesCbcFacade, this.sessionKey, this.instanceAesSubKeyCache, this.symmetricKeyDeriver)
			}
			case SymmetricCipherVersion.AeadWithGroupKey: {
				if (this.nullableKdfNonce == null) {
					throw new CryptoError("no kdf nonce for group key encrypted value")
				}
				const associatedData = stringToUtf8Uint8Array(AEAD_ATTRIBUTE_ON_UNAUTHENTICATED_INSTANCE_GROUP_KEY_DOMAIN + fieldPath)
				return new AeadWithGroupKeyDecryptor(
					parsedCiphertext,
					this.aeadFacade,
					this.nullableKdfNonce,
					this.globalInstanceTypeId,
					this.symmetricKeyDeriver,
					associatedData,
					this.instanceAeadSubKeyCache,
				)
			}
			case SymmetricCipherVersion.AeadWithSessionKey: {
				if (this.sessionKey == null) {
					return MissingSessionKey
				}
				const associatedData = stringToUtf8Uint8Array(AEAD_ATTRIBUTE_ON_UNAUTHENTICATED_INSTANCE_SESSION_KEY_DOMAIN + fieldPath)
				return new AeadWithSessionKeyDecryptor(
					parsedCiphertext,
					this.aeadFacade,
					this.sessionKey,
					this.globalInstanceTypeId,
					this.symmetricKeyDeriver,
					associatedData,
					this.instanceAeadSubKeyCache,
				)
			}
		}
	}
}

export type SubKeyInfo = Nullable<
	| {
			cipherVersion: typeof SymmetricCipherVersion.AesCbcThenHmac | typeof SymmetricCipherVersion.AeadWithSessionKey
			sessionKey: Nullable<AesKey>
	  }
	| {
			cipherVersion: typeof SymmetricCipherVersion.AeadWithGroupKey
			groupKey: Nullable<VersionedKey>
			kdfNonce: Nullable<KdfNonce>
	  }
>

export class SubKeyProvider {
	constructor(
		private readonly subKeyInfo: SubKeyInfo,
		private readonly symmetricKeyDeriver: SymmetricKeyDeriver,
		private readonly clientTypeModel: ClientTypeModel,
	) {}

	getSubKeys = lazyMemoized(() => {
		if (this.subKeyInfo == null) {
			throw new CryptoError(`Encrypting ${this.clientTypeModel.app}/${this.clientTypeModel.name} requires a cipher version and a key!`)
		}
		switch (this.subKeyInfo.cipherVersion) {
			case SymmetricCipherVersion.AesCbcThenHmac: {
				if (this.subKeyInfo.sessionKey == null) {
					throw new CryptoError(`Encrypting ${this.clientTypeModel.app}/${this.clientTypeModel.name} requires a session key!`)
				}
				return this.symmetricKeyDeriver.deriveSubKeys(this.subKeyInfo.sessionKey, SymmetricCipherVersion.AesCbcThenHmac) as AesCbcThenHmacSubKeys
			}
			case SymmetricCipherVersion.AeadWithGroupKey: {
				if (this.subKeyInfo.groupKey == null || this.subKeyInfo.kdfNonce == null) {
					throw new CryptoError(`Encrypting ${this.clientTypeModel.app}/${this.clientTypeModel.name} requires a group key and KDF nonce!`)
				}
				// FIXME at this point we are actually using the KDF nonce to encrypt some value, so we must make sure that value is saved on the instance
				return this.symmetricKeyDeriver.deriveSubKeysAeadFromGroupKey(
					this.subKeyInfo.groupKey,
					this.subKeyInfo.kdfNonce,
					String(this.clientTypeModel.id),
				)
			}
			case SymmetricCipherVersion.AeadWithSessionKey: {
				if (this.subKeyInfo.sessionKey == null) {
					throw new CryptoError(`Encrypting ${this.clientTypeModel.app}/${this.clientTypeModel.name} requires a session key!`)
				}
				return this.symmetricKeyDeriver.deriveSubKeysAeadFromSessionKey(this.subKeyInfo.sessionKey, this.clientTypeModel.type)
			}
		}
	})
}

export type ParsedCiphertextUnusedReservedUnauthenticated = {
	cipherVersion: typeof SymmetricCipherVersion.UnusedReservedUnauthenticated
	initializationVector: InitializationVector
	ciphertext: Uint8Array
	initializationVectorVariant: InitializationVectorVariant
}
export type ParsedCiphertextAesCbcThenHmac = {
	cipherVersion: typeof SymmetricCipherVersion.AesCbcThenHmac
	initializationVector: InitializationVector
	ciphertext: Uint8Array
	macTag: MacTag
	initializationVectorVariant: InitializationVectorVariant
}
export type ParsedCiphertextAeadWithGroupKey = {
	cipherVersion: typeof SymmetricCipherVersion.AeadWithGroupKey
	groupKeyVersion: KeyVersion
	initializationVector: InitializationVector
	ciphertext: Uint8Array
	macTag: MacTag
}
export type ParsedCiphertextAeadWithSessionKey = {
	cipherVersion: typeof SymmetricCipherVersion.AeadWithSessionKey
	initializationVector: InitializationVector
	ciphertext: Uint8Array
	macTag: MacTag
}

export type ParsedCiphertextAesCbc = ParsedCiphertextUnusedReservedUnauthenticated | ParsedCiphertextAesCbcThenHmac
export type ParsedCiphertextAead = ParsedCiphertextAeadWithGroupKey | ParsedCiphertextAeadWithSessionKey
export type ParsedCiphertext = ParsedCiphertextAesCbc | ParsedCiphertextAead

export enum InitializationVectorVariant { // TODO: add this information to the initialization vector directly?!
	Fixed,
	Random,
}

export enum AuthenticationEnforcement {
	Strict,
	Relaxed,
}

export enum PaddingStandard {
	None,
	Pkcs5,
}

export function parseVersionedCiphertext(
	versionedCiphertext: Uint8Array,
	initializationVectorVariant: InitializationVectorVariant = InitializationVectorVariant.Random,
): ParsedCiphertext {
	if (versionedCiphertext.length % 2 === 0) {
		return parseVersionedCipherTextUnusedReservedUnauthenticated(versionedCiphertext, initializationVectorVariant)
	}

	const versionByte = versionedCiphertext[0]
	if (!Object.values(SymmetricCipherVersion).includes(versionByte as SymmetricCipherVersion)) {
		throw new CryptoError("invalid cipher version")
	}
	const cipherVersion = versionByte as SymmetricCipherVersion
	let ciphertext = versionedCiphertext.subarray(SYMMETRIC_CIPHER_VERSION_PREFIX_LENGTH_BYTES)

	if (cipherVersion === SymmetricCipherVersion.UnusedReservedUnauthenticated) {
		return parseVersionedCipherTextUnusedReservedUnauthenticated(ciphertext, initializationVectorVariant)
	}

	let groupKeyVersion: Nullable<KeyVersion> = null
	if (cipherVersion === SymmetricCipherVersion.AeadWithGroupKey) {
		;({ groupKeyVersion, ciphertext } = extractGroupKeyVersion(ciphertext))
	}

	let macTag: MacTag
	;({ ciphertext, macTag } = extractMacTag(ciphertext))

	if (
		initializationVectorVariant === InitializationVectorVariant.Fixed &&
		(cipherVersion === SymmetricCipherVersion.AeadWithGroupKey || cipherVersion === SymmetricCipherVersion.AeadWithSessionKey)
	) {
		throw new CryptoError("AEAD requires a random initialization vector")
	}

	let initializationVector: InitializationVector
	if (initializationVectorVariant === InitializationVectorVariant.Random) {
		;({ initializationVector, ciphertext } = extractInitializationVector(ciphertext))
	} else {
		initializationVector = FIXED_INITIALIZATION_VECTOR
	}

	switch (cipherVersion) {
		case SymmetricCipherVersion.AesCbcThenHmac:
			return {
				cipherVersion,
				initializationVector,
				ciphertext,
				macTag,
				initializationVectorVariant,
			}
		case SymmetricCipherVersion.AeadWithGroupKey:
			return {
				cipherVersion,
				groupKeyVersion: assertNotNull(groupKeyVersion),
				initializationVector: initializationVector,
				ciphertext,
				macTag,
			}
		case SymmetricCipherVersion.AeadWithSessionKey:
			return {
				cipherVersion,
				initializationVector: initializationVector,
				ciphertext,
				macTag,
			}
	}
}

function parseVersionedCipherTextUnusedReservedUnauthenticated(
	ciphertext: Uint8Array,
	initializationVectorVariant: InitializationVectorVariant,
): ParsedCiphertextUnusedReservedUnauthenticated {
	let initializationVector
	if (initializationVectorVariant === InitializationVectorVariant.Random) {
		;({ initializationVector, ciphertext } = extractInitializationVector(ciphertext))
	} else {
		initializationVector = FIXED_INITIALIZATION_VECTOR
	}
	return {
		cipherVersion: SymmetricCipherVersion.UnusedReservedUnauthenticated,
		initializationVector,
		ciphertext,
		initializationVectorVariant,
	}
}

function extractInitializationVector(ciphertext: Uint8Array): { initializationVector: InitializationVector; ciphertext: Uint8Array } {
	if (ciphertext.length < INITIALIZATION_VECTOR_LENGTH_BYTES) {
		throw new CryptoError("aes decryption failed> initialization vector must be 128 bits")
	}
	return {
		initializationVector: validateInitializationVectorLength(ciphertext.subarray(0, INITIALIZATION_VECTOR_LENGTH_BYTES)),
		ciphertext: ciphertext.subarray(INITIALIZATION_VECTOR_LENGTH_BYTES),
	}
}

function extractMacTag(ciphertext: Uint8Array): { ciphertext: Uint8Array; macTag: MacTag } {
	if (ciphertext.length < SYMMETRIC_AUTHENTICATION_TAG_LENGTH_BYTES) {
		throw new CryptoError("aes decryption failed> message authentication code must be 256 bits")
	}
	return {
		ciphertext: ciphertext.subarray(0, ciphertext.length - SYMMETRIC_AUTHENTICATION_TAG_LENGTH_BYTES),
		macTag: ciphertext.subarray(ciphertext.length - SYMMETRIC_AUTHENTICATION_TAG_LENGTH_BYTES) as MacTag,
	}
}

function extractGroupKeyVersion(ciphertext: Uint8Array): { groupKeyVersion: KeyVersion; ciphertext: Uint8Array } {
	if (ciphertext.length < 2) {
		throw new CryptoError("aes decryption failed> group key version (including length) must be 16 bits")
	}
	const keyVersionLengthByte = ciphertext[0]
	if (keyVersionLengthByte !== 0) {
		throw new CryptoError("aes decryption failed> currently only one byte is supported for group key versions")
	}
	const groupKeyVersion = ciphertext[1]
	if (!isKeyVersion(groupKeyVersion)) {
		throw new CryptoError("aes decryption failed> unsupported group key version number")
	}
	return {
		groupKeyVersion,
		ciphertext: ciphertext.subarray(2),
	}
}

/**
 * This facade contains all methods for encryption/ decryption for symmetric encryption incl. AES-128 and AES-256 in CBC mode or AEAD.
 *
 * Depending on the symmetric cipher version it adds an HMAC tag (Encrypt-then-Mac), in which case two different keys for encryption and authentication are
 * derived from the provided secret key.
 *
 * In case of AEAD, there is additional associated data. Needed both for encryption and decryption, but it is not part of the created ciphertext.
 */
export class SymmetricCipherFacade {
	/** whether we can use SubtleCrypto for big chunks of data (we use JS impl for most encryption) */
	private readonly subtleCryptoAvailable: boolean
	constructor(
		private readonly aesCbcFacade: AesCbcFacade,
		private readonly aeadFacade: AeadFacade,
		private readonly symmetricKeyDeriver: SymmetricKeyDeriver,
	) {
		this.subtleCryptoAvailable = crypto.subtle != null
		if (!this.subtleCryptoAvailable) {
			console.log("SubtleCrypto is not available, falling back to JS AES impl of decryption")
		}
	}

	getInstanceDecryptor(sessionKey: Nullable<AesKey>, kdfNonce: Nullable<KdfNonce>, instanceTypeId: string): InstanceDecryptor {
		return new InstanceDecryptor(sessionKey, kdfNonce, instanceTypeId, this.aesCbcFacade, this.aeadFacade, this.symmetricKeyDeriver)
	}

	/**
	 * Encrypts a byte array with AES in CBC mode.
	 *
	 * @param key   The key to use for the encryption.
	 * @param bytes The data to encrypt.
	 * @return The encrypted bytes.
	 */
	encryptBytes(key: AesKey | AesSubKeys, bytes: Uint8Array): Uint8Array {
		return this.encrypt(key, bytes, PaddingStandard.Pkcs5, SymmetricCipherVersion.AesCbcThenHmac)
	}

	encryptBytesWithAead(subKeys: AeadSubKeys, bytes: Uint8Array, associatedData: Uint8Array): Uint8Array {
		return this.encryptWithAead(subKeys, bytes, associatedData)
	}

	/**
	 * Encrypts a byte array with AES in CBC mode.
	 *
	 * Forces encryption without authentication. Only use in backward compatibility tests.
	 *
	 * @deprecated
	 */
	encryptBytesDeprecatedUnauthenticated(key: AesKey, bytes: Uint8Array): Uint8Array {
		return this.encrypt(
			key,
			bytes,
			PaddingStandard.Pkcs5,
			SymmetricCipherVersion.UnusedReservedUnauthenticated,
			InitializationVectorVariant.Random,
			AuthenticationEnforcement.Relaxed,
		)
	}

	/**
	 * Encrypts a byte array with AES in CBC mode with a custom initialization vector.
	 *
	 * @deprecated use encryptBytes instead
	 */
	encryptBytesDeprecatedCustomIv(key: AesKey, bytes: Uint8Array, initializationVector: InitializationVector): Uint8Array {
		const cipherVersion: SymmetricAesCipherVersion = SymmetricCipherVersion.AesCbcThenHmac
		const subKeys = this.symmetricKeyDeriver.deriveSubKeys(key, cipherVersion)
		return this.aesCbcFacade.encrypt(subKeys, bytes, InitializationVectorVariant.Random, initializationVector, PaddingStandard.Pkcs5, cipherVersion)
	}

	/**
	 * Encrypts a byte array with AES in CBC mode with a custom initialization vector.
	 *
	 * Forces encryption without authentication. The custom initialization vector is prepended to the returned CBC ciphertext.
	 *
	 * @deprecated use encryptBytes instead.
	 */
	encryptBytesDeprecatedUnauthenticatedCustomIv(key: AesKey, bytes: Uint8Array, initializationVector: InitializationVector): Uint8Array {
		const cipherVersion: SymmetricAesCipherVersion = SymmetricCipherVersion.UnusedReservedUnauthenticated
		const subKeys = this.symmetricKeyDeriver.deriveSubKeys(key, cipherVersion)
		return this.aesCbcFacade.encrypt(
			subKeys,
			bytes,
			InitializationVectorVariant.Random,
			initializationVector,
			PaddingStandard.Pkcs5,
			cipherVersion,
			AuthenticationEnforcement.Relaxed,
		)
	}

	/**
	 * Decrypts byte array with AES in CBC mode.
	 *
	 * @param key   The key to use for the decryption.
	 * @param bytes A byte array that was encrypted with the same key before.
	 * @return The decrypted bytes.
	 */
	public decryptBytes(key: AesKey, bytes: Uint8Array): Uint8Array {
		return this.decrypt(key, bytes, PaddingStandard.Pkcs5)
	}

	public async asyncDecryptBytes(key: AesKey, bytes: Uint8Array): Promise<Uint8Array> {
		if (this.subtleCryptoAvailable) {
			return this.decryptAsync(key, bytes)
		} else {
			return this.decrypt(key, bytes, PaddingStandard.Pkcs5)
		}
	}

	/**
	 * Decrypts byte array without enforcing authentication.
	 *
	 * ONLY USE FOR LEGACY data!
	 *
	 * @deprecated
	 */
	public decryptBytesDeprecatedUnauthenticated(key: AesKey, bytes: Uint8Array): Uint8Array {
		return this.decrypt(key, bytes, PaddingStandard.Pkcs5, InitializationVectorVariant.Random, AuthenticationEnforcement.Relaxed)
	}

	/**
	 * Decrypts a key without enforcing authentication.
	 * Must include an initialization vector in the ciphertext.
	 *
	 * ONLY USE FOR LEGACY data!
	 *
	 * @deprecated
	 */
	public decryptKeyDeprecatedUnauthenticated(key: AesKey, bytes: Uint8Array): AesKey {
		return uint8ArrayToKey(this.decrypt(key, bytes, PaddingStandard.None, InitializationVectorVariant.Random, AuthenticationEnforcement.Relaxed))
	}

	/**
	 * Decrypts a key without enforcing authentication.
	 * The fixed initialization vector will be used and must not be included in the ciphertext.
	 *
	 * ONLY USE FOR LEGACY data!
	 *
	 * @deprecated
	 */
	public decryptKeyDeprecatedUnauthenticatedFixedIv(key: AesKey, bytes: Uint8Array): AesKey {
		return uint8ArrayToKey(this.decrypt(key, bytes, PaddingStandard.None, InitializationVectorVariant.Fixed, AuthenticationEnforcement.Relaxed))
	}

	/**
	 * Encrypts a hex coded key with AES in CBC mode.
	 *
	 * @param key          The key to use for the encryption.
	 * @param keyToEncrypt The key that shall be encrypted.
	 * @return The encrypted key.
	 */
	encryptKey(key: AesKey, keyToEncrypt: AesKey): Uint8Array {
		switch (getAndVerifyAesKeyLength(key)) {
			case AesKeyLength.Aes128:
				// we never authenticate keys encrypted with a legacy AES-128 key, because we rotate all keys to 256 to ensure authentication
				return this.encrypt(
					key,
					keyToUint8Array(keyToEncrypt),
					PaddingStandard.None,
					SymmetricCipherVersion.UnusedReservedUnauthenticated,
					InitializationVectorVariant.Fixed,
				)
			case AesKeyLength.Aes256:
				return this.encrypt(key, keyToUint8Array(keyToEncrypt), PaddingStandard.None, SymmetricCipherVersion.AesCbcThenHmac)
		}
	}

	/**
	 * Decrypts a key with AES in CBC mode.
	 *
	 * @param key   The key to use for the decryption.
	 * @param bytes The key that shall be decrypted.
	 * @return The decrypted key.
	 */
	public decryptKey(key: AesKey, bytes: Uint8Array): AesKey {
		switch (getAndVerifyAesKeyLength(key)) {
			case AesKeyLength.Aes128:
				return uint8ArrayToKey(this.decrypt(key, bytes, PaddingStandard.None, InitializationVectorVariant.Fixed))
			case AesKeyLength.Aes256:
				return uint8ArrayToKey(this.decrypt(key, bytes, PaddingStandard.None))
		}
	}

	private encrypt(
		key: AesKey | AesSubKeys,
		plaintext: Uint8Array,
		paddingStandard: PaddingStandard,
		cipherVersion: SymmetricAesCipherVersion,
		initializationVectorVariant: InitializationVectorVariant = InitializationVectorVariant.Random,
		authenticationEnforcement: AuthenticationEnforcement = AuthenticationEnforcement.Strict,
	): Uint8Array {
		const initializationVector =
			initializationVectorVariant === InitializationVectorVariant.Random ? generateInitializationVector() : FIXED_INITIALIZATION_VECTOR
		let subKeys: AesSubKeys
		if (Array.isArray(key)) {
			subKeys = this.symmetricKeyDeriver.deriveSubKeys(key, cipherVersion)
		} else {
			subKeys = key
		}
		return this.aesCbcFacade.encrypt(
			subKeys,
			plaintext,
			initializationVectorVariant,
			initializationVector,
			paddingStandard,
			cipherVersion,
			authenticationEnforcement,
		)
	}

	private encryptWithAead(subKeys: AeadSubKeys, plaintext: Uint8Array, associatedData: Uint8Array): Uint8Array {
		return this.aeadFacade.encrypt(subKeys, plaintext, associatedData)
	}

	private decrypt(
		key: AesKey,
		cipherText: Uint8Array,
		paddingStandard: PaddingStandard,
		initializationVectorVariant: InitializationVectorVariant = InitializationVectorVariant.Random,
		authenticationEnforcement: AuthenticationEnforcement = AuthenticationEnforcement.Strict,
	): Uint8Array {
		const parsedCiphertext = parseVersionedCiphertext(cipherText, initializationVectorVariant)
		switch (parsedCiphertext.cipherVersion) {
			case SymmetricCipherVersion.UnusedReservedUnauthenticated:
			case SymmetricCipherVersion.AesCbcThenHmac: {
				const subKeys = this.symmetricKeyDeriver.deriveSubKeys(key, parsedCiphertext.cipherVersion)
				return this.aesCbcFacade.decrypt(subKeys, parsedCiphertext, paddingStandard, authenticationEnforcement)
			}
			case SymmetricCipherVersion.AeadWithGroupKey:
			case SymmetricCipherVersion.AeadWithSessionKey: {
				// use this as soon as we define what to use as associated data
				throw new Error("not yet enabled")
			}
		}
	}

	private decryptAsync(
		key: AesKey,
		ciphertext: Uint8Array,
		initializationVectorVariant: InitializationVectorVariant = InitializationVectorVariant.Random,
		authenticationEnforcement: AuthenticationEnforcement = AuthenticationEnforcement.Strict,
	): Promise<Uint8Array> {
		const parsedCiphertext = parseVersionedCiphertext(ciphertext, initializationVectorVariant)
		switch (parsedCiphertext.cipherVersion) {
			case SymmetricCipherVersion.UnusedReservedUnauthenticated:
			case SymmetricCipherVersion.AesCbcThenHmac: {
				const subKeys = this.symmetricKeyDeriver.deriveSubKeys(key, parsedCiphertext.cipherVersion)
				return this.aesCbcFacade.decryptAsync(subKeys, parsedCiphertext, authenticationEnforcement)
			}
			case SymmetricCipherVersion.AeadWithGroupKey:
			case SymmetricCipherVersion.AeadWithSessionKey: {
				// use this as soon as we define what to use as associated data
				throw new Error("not yet enabled")
			}
		}
	}

	getSubKeyProvider(subKeyInfo: SubKeyInfo, clientTypeModel: ClientTypeModel) {
		return new SubKeyProvider(subKeyInfo, this.symmetricKeyDeriver, clientTypeModel)
	}
}
export const SYMMETRIC_CIPHER_FACADE = new SymmetricCipherFacade(AES_CBC_FACADE, AEAD_FACADE, SYMMETRIC_KEY_DERIVER)
