import { PublicKeyIdentifierType } from "@tutao/app-env"

export type PublicKeyIdentifier = {
	identifier: string
	identifierType: PublicKeyIdentifierType
}
export type CryptoTypes = {
	pubKeyVersion: NumberString
	pubEccKey: null | Uint8Array
	pubKyberKey: null | Uint8Array
	pubRsaKey: null | Uint8Array
}
export enum SigningKeyPairType {
	Ed25519,
}
export enum KeyLength {
	b128 = "128",
	b256 = "256",
}

export type EntropySource = "mouse" | "touch" | "key" | "random" | "static" | "time" | "accel"
export type HkdfKeyDerivationDomains =
	| "userGroupKeyDistributionKey"
	| "newAdminPubKeyAuthKeyForUserGroupKeyRotation"
	| "adminGroupDistributionKeyPairEncryptionKey"
	| "adminGroupDistKeyPairAuthKeyForMultiAdminRotation"
	| "newAdminSymKeyAuthKeyForMultiAdminRotationAsUser"
	| "newUserGroupKeyAuthKeyForRotationAsNonAdminUser"
	| "versionedUserGroupKeyDistributionKey"
	| "publicIdentityKey"
export type MacTag = Uint8Array & { __brand: "macTag" }
export const UNIT_SEPARATOR_CHAR = "" as const
export type DomainSeparator = `${string}${typeof UNIT_SEPARATOR_CHAR}`
