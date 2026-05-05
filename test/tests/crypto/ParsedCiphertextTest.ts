import o, { assertThrows } from "@tutao/otest"
import { FIXED_INITIALIZATION_VECTOR, generateInitializationVector, MacTag, random, SymmetricCipherVersion } from "@tutao/crypto"
import { concat, KeyVersion } from "@tutao/utils"
import { BLOCK_SIZE_BYTES, SYMMETRIC_AUTHENTICATION_TAG_LENGTH_BYTES } from "@tutao/crypto/symmetric-cipher-utils"
import {
	InitializationVectorVariant,
	ParsedCiphertextAeadWithGroupKey,
	ParsedCiphertextUnusedReservedUnauthenticated,
	parseVersionedCiphertext,
} from "../../../src/crypto/encryption/symmetric/decryption/ParsedCiphertext"
import { CryptoError } from "@tutao/crypto/error"

o.spec("ParsedCiphertextTest idk", () => {
	o.test("can parse UnusedReservedUnauthenticated with fixed initialization vector", async () => {
		const symmetricCipherVersion = SymmetricCipherVersion.UnusedReservedUnauthenticated
		const ciphertext = random.generateRandomData(BLOCK_SIZE_BYTES)

		const versionedCiphertext = concat(Uint8Array.of(symmetricCipherVersion), ciphertext)
		const parsedCiphertext = parseVersionedCiphertext(
			versionedCiphertext,
			InitializationVectorVariant.Fixed,
		) as ParsedCiphertextUnusedReservedUnauthenticated
		o(parsedCiphertext.cipherVersion).equals(symmetricCipherVersion)
		o(parsedCiphertext.initializationVector).deepEquals(FIXED_INITIALIZATION_VECTOR)
		o(parsedCiphertext.ciphertext).deepEquals(ciphertext)
		const parsedCiphertextNoVersionByte = parseVersionedCiphertext(
			ciphertext,
			InitializationVectorVariant.Fixed,
		) as ParsedCiphertextUnusedReservedUnauthenticated
		o(parsedCiphertextNoVersionByte).deepEquals(parsedCiphertext)
	})

	o.test("can parse UnusedReservedUnauthenticated with random initialization vector", async () => {
		const symmetricCipherVersion = SymmetricCipherVersion.UnusedReservedUnauthenticated
		const initializationVector = generateInitializationVector()
		const ciphertext = random.generateRandomData(BLOCK_SIZE_BYTES)

		const versionedCiphertext = concat(Uint8Array.of(symmetricCipherVersion), initializationVector, ciphertext)
		const parsedCiphertext = parseVersionedCiphertext(versionedCiphertext) as ParsedCiphertextUnusedReservedUnauthenticated
		o(parsedCiphertext.cipherVersion).equals(symmetricCipherVersion)
		o(parsedCiphertext.initializationVector).deepEquals(initializationVector)
		o(parsedCiphertext.ciphertext).deepEquals(ciphertext)
		const parsedCiphertextNoVersionByte = parseVersionedCiphertext(
			concat(initializationVector, ciphertext),
		) as ParsedCiphertextUnusedReservedUnauthenticated
		o(parsedCiphertextNoVersionByte).deepEquals(parsedCiphertext)
	})

	o.test("can parse AEAD with group key", async () => {
		// At the time of writing, this versioned ciphertext contains all the parts that a versioned ciphertext can contain
		const symmetricCipherVersion = SymmetricCipherVersion.AeadWithGroupKey
		const groupKeyVersionLength = 0
		const groupKeyVersion: KeyVersion = 42
		const initializationVector = generateInitializationVector()
		const ciphertext = Uint8Array.of(0, 1, 2, 3)
		const macTag = random.generateRandomData(SYMMETRIC_AUTHENTICATION_TAG_LENGTH_BYTES) as MacTag

		const versionedCiphertext = concat(
			Uint8Array.of(symmetricCipherVersion, groupKeyVersionLength, groupKeyVersion),
			initializationVector,
			ciphertext,
			macTag,
		)
		const e = await assertThrows(CryptoError, async () => parseVersionedCiphertext(versionedCiphertext, InitializationVectorVariant.Fixed))
		o(e.message).equals("AEAD requires a random initialization vector")
		const parsedCiphertext = parseVersionedCiphertext(versionedCiphertext) as ParsedCiphertextAeadWithGroupKey
		o(parsedCiphertext.cipherVersion).equals(symmetricCipherVersion)
		o(parsedCiphertext.groupKeyVersion).equals(groupKeyVersion)
		o(parsedCiphertext.initializationVector).deepEquals(initializationVector)
		o(parsedCiphertext.ciphertext).deepEquals(ciphertext)
		o(parsedCiphertext.macTag).deepEquals(macTag)
	})
})
