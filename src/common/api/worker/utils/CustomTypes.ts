import { PresentableKeyVerificationState } from "@tutao/app-env"
import { Contact, File } from "../../../../entities/tutanota/TypeRefs"
import { DataFile } from "./DataFile"

// .msg export is handled in DesktopFileExport because it uses APIs that can't be loaded web side
export type MailExportMode = "msg" | "eml"

/**
 * a reference by path to a file on disk
 */
export interface FileReference {
	readonly _type: "FileReference"
	name: string
	mimeType: string
	location: string
	size: number
	cid?: string
}
export type Attachment = File | DataFile | FileReference
export const enum RecipientType {
	UNKNOWN = "unknown",
	INTERNAL = "internal",
	EXTERNAL = "external",
}

export interface Recipient {
	readonly address: string
	readonly name: string
	readonly type: RecipientType
	readonly contact: Contact | null
	readonly verificationState: PresentableKeyVerificationState
}

/**
 * A more convenient representation of a recipient,
 * For when you don't have all the recipient data yet
 * Generally should be used as an input, rather than as an output
 */
export interface PartialRecipient {
	address: string
	name?: string | None
	type?: RecipientType | None
	contact?: Contact | IdTuple | None
}

export type RecipientList = Array<PartialRecipient>
/**
 * A collection of recipients
 * When it's a single list, will generally be interpreted as "to" recipients
 */
export type Recipients =
	| {
			to?: RecipientList
			cc?: RecipientList
			bcc?: RecipientList
	  }
	| RecipientList
