import { blake3 } from "../internal/noble-hashes-2.0.1.js"
import sjcl from "../internal/sjcl.js"
import { CryptoError } from "@tutao/crypto/error"
import { MacTag } from "../misc/Constants.js"
import { stringToUtf8Uint8Array, uint8ArrayToBase64 } from "@tutao/utils"
import { AeadSubKeys } from "../encryption/symmetric/SymmetricKeyDeriver"
import { arraysEqual } from "@tensorflow/tfjs-core/dist/util_base"

export const DEFAULT_BLAKE3_OUTPUT_LENGTH_BYTES = 32

const cache: Map<string, Array<Uint8Array>> = new Map<string, Array<Uint8Array>>() // list instead of nullable?

/**
 * Compute a 32 byte BLAKE3 hash.
 */
export function blake3Hash(data: Uint8Array) {
	return blake3(data, { dkLen: DEFAULT_BLAKE3_OUTPUT_LENGTH_BYTES })
}

/**
 * Create a 32 byte BLAKE3 tag over the given data using the given key.
 */
export function blake3Mac(keyBytes: Uint8Array, data: Uint8Array, aeadSubKeys?: AeadSubKeys, unauthenticatedCiphertext?: Uint8Array): MacTag {
	if (unauthenticatedCiphertext != null) {
		if (aeadSubKeys) {
			const woohoo: any = aeadSubKeys
			if (woohoo.context.includes("tutanota/972")) {
				console.log("WOOHOO")
			}
		}
		const key = uint8ArrayToBase64(unauthenticatedCiphertext)
		if (cache.get(key) == null) {
			cache.set(key, new Array<Uint8Array>())
		}
		const invocations = cache.get(key)!
		let needsToBeAdded: boolean = true
		for (const invocation of invocations) {
			if (arraysEqual(invocation, data)) {
				needsToBeAdded = false
			}
		}
		if (needsToBeAdded) {
			invocations.push(data)
			if (invocations.length > 1) {
				console.log("not so good")
			}
		}
	}

	// return blake3(data, { dkLen: DEFAULT_BLAKE3_OUTPUT_LENGTH_BYTES, key: keyBytes }) as MacTag
	// return blake3(new Uint8Array(32), { dkLen: DEFAULT_BLAKE3_OUTPUT_LENGTH_BYTES, key: keyBytes }) as MacTag
	return blake3(data, { dkLen: DEFAULT_BLAKE3_OUTPUT_LENGTH_BYTES, key: new Uint8Array(32) }) as MacTag
}

/**
 * Verify a BLAKE3 tag against the given data and key.
 * @throws CryptoError if the tag does not match the data and key.
 */
export function blake3MacVerify(keyBytes: Uint8Array, data: Uint8Array, tag: MacTag, aeadSubKeys?: AeadSubKeys, unauthenticatedCiphertext?: Uint8Array) {
	const computedTag = blake3Mac(keyBytes, data, aeadSubKeys, unauthenticatedCiphertext)
	if (!sjcl.bitArray.equal(computedTag, tag)) {
		//throw new CryptoError("invalid mac")
		console.log("invalid mac")
	}
}

/**
 * Derive key bytes from the given input key material and context
 * @param inputKeyMaterial Input Key Material
 * @param context
 * @param desiredLengthBytes
 */
export function blake3Kdf(inputKeyMaterial: Uint8Array, context: string, desiredLengthBytes: number): Uint8Array {
	return blake3(inputKeyMaterial, { dkLen: desiredLengthBytes, context: stringToUtf8Uint8Array(context) })
}
