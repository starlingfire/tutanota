import * as tutanotaTypeRefs from "../../entities/tutanota/TypeRefs"
import {
	AccountType,
	Const,
	FREE_OFFLINE_STORAGE_DEFAULT_TIME_RANGE_DAYS,
	MailSetKind,
	PAID_OFFLINE_STORAGE_DEFAULT_TIME_RANGE_DAYS,
	SpamRuleFieldType,
	SpamRuleType,
	SYSTEM_FOLDERS,
} from "@tutao/app-env"
import { downcast } from "@tutao/utils"
import * as sysTypeRefs from "../../meta/sys/TypeRefs"
import { getAsEnumValue } from "../../meta/TypeRefUtils"

export const getMailFolderType = (folder: tutanotaTypeRefs.MailSet): MailSetKind => downcast(folder.folderType)

export function isFolder(folder: tutanotaTypeRefs.MailSet): boolean {
	switch (folder.folderType) {
		case MailSetKind.CUSTOM:
		case MailSetKind.INBOX:
		case MailSetKind.SENT:
		case MailSetKind.TRASH:
		case MailSetKind.ARCHIVE:
		case MailSetKind.SPAM:
		case MailSetKind.DRAFT:
		case MailSetKind.SCHEDULED:
			return true
		case MailSetKind.ALL:
		case MailSetKind.LABEL:
		case MailSetKind.IMPORTED:
		default:
			return false
	}
}

/**
 * These are mail sets that are managed by the server and cannot be mutated by the client
 *
 * They have the following restrictions:
 *
 * - Mails cannot be moved in or out of these folders by the client (most other actions are still possible, such as labels and marking read/unread)
 * - Subfolders cannot be created or moved in this folder by the client
 */
export const READ_ONLY_SYSTEM_FOLDERS = Object.freeze([MailSetKind.SCHEDULED])

/**
 * @return true if {@link mailSet} is a read-only folder (see {@link READ_ONLY_SYSTEM_FOLDERS} for more info)
 */
export function isFolderReadOnly(mailSet: tutanotaTypeRefs.MailSet) {
	return READ_ONLY_SYSTEM_FOLDERS.includes(mailSet.folderType as MailSetKind)
}

export function isPermanentDeleteAllowedMailSetKind(mailsetKind: MailSetKind) {
	switch (mailsetKind) {
		case MailSetKind.TRASH:
		case MailSetKind.SPAM:
			return true
		case MailSetKind.CUSTOM:
		case MailSetKind.LABEL:
		case MailSetKind.INBOX:
		case MailSetKind.DRAFT:
		case MailSetKind.SENT:
		case MailSetKind.ARCHIVE:
		case MailSetKind.ALL:
		case MailSetKind.IMPORTED:
		case MailSetKind.SCHEDULED:
		default:
			return false
	}
}

export function isPermanentDeleteAllowedForFolder(mailSet: tutanotaTypeRefs.MailSet) {
	return isPermanentDeleteAllowedMailSetKind(mailSet.folderType as MailSetKind)
}

export function isNestableMailSet(mailSet: tutanotaTypeRefs.MailSet): boolean {
	return mailSet.folderType === MailSetKind.CUSTOM
}

export function isVisibleSystemMailSet(mailSet: tutanotaTypeRefs.MailSet): boolean {
	switch (mailSet.folderType) {
		case MailSetKind.INBOX:
		case MailSetKind.SENT:
		case MailSetKind.TRASH:
		case MailSetKind.ARCHIVE:
		case MailSetKind.SPAM:
		case MailSetKind.DRAFT:
		case MailSetKind.SCHEDULED:
			return true
		case MailSetKind.CUSTOM:
		case MailSetKind.ALL:
		case MailSetKind.LABEL:
		case MailSetKind.IMPORTED:
		default:
			return false
	}
}

export function canHaveDescendents(mailSet: tutanotaTypeRefs.MailSet): boolean {
	switch (mailSet.folderType) {
		case MailSetKind.CUSTOM:
		case MailSetKind.INBOX:
		case MailSetKind.DRAFT:
		case MailSetKind.SENT:
		case MailSetKind.ARCHIVE:
			return true
		case MailSetKind.TRASH:
		case MailSetKind.SPAM:
		case MailSetKind.ALL:
		case MailSetKind.LABEL:
		case MailSetKind.IMPORTED:
		case MailSetKind.SCHEDULED:
		default:
			return false
	}
}

export function isEditableMailSet(mailSet: tutanotaTypeRefs.MailSet): boolean {
	switch (mailSet.folderType) {
		case MailSetKind.CUSTOM:
		case MailSetKind.LABEL:
			return true
		case MailSetKind.INBOX:
		case MailSetKind.DRAFT:
		case MailSetKind.SENT:
		case MailSetKind.TRASH:
		case MailSetKind.ARCHIVE:
		case MailSetKind.SPAM:
		case MailSetKind.ALL:
		case MailSetKind.IMPORTED:
		case MailSetKind.SCHEDULED:
		default:
			return false
	}
}

export function isTopLevelMailSet(mailSet: tutanotaTypeRefs.MailSet): boolean {
	return mailSet.parentFolder == null
}

export function isLabel(folder: tutanotaTypeRefs.MailSet): boolean {
	return folder.folderType === MailSetKind.LABEL
}

export function getMailSetKind(folder: tutanotaTypeRefs.MailSet): MailSetKind {
	return folder.folderType as MailSetKind
}

export const MOVE_SYSTEM_FOLDERS = Object.freeze([
	MailSetKind.INBOX,
	MailSetKind.SENT,
	MailSetKind.TRASH,
	MailSetKind.ARCHIVE,
	MailSetKind.SPAM,
	MailSetKind.DRAFT,
] as const)

export function getSpamRuleType(spamRule: sysTypeRefs.EmailSenderListElement): SpamRuleType | null {
	return getAsEnumValue(SpamRuleType, spamRule.type)
}

export function getSpamRuleField(spamRule: sysTypeRefs.EmailSenderListElement): SpamRuleFieldType {
	return downcast(spamRule.field)
}

export type MailboxExportState =
	| {
			type: "running"
			userId: Id
			mailboxId: Id
			exportDirectoryPath: string
			mailBagId: Id
			mailId: Id
			exportedMails: number
			failedCount: number
			failedMailIds: IdTuple[]
	  }
	| {
			type: "finished"
			userId: Id
			mailboxId: Id
			exportDirectoryPath: string
			failedCount: number
			failedMailIds: IdTuple[]
	  }
	| {
			type: "locked"
			userId: Id
	  }
export type SimpleMoveMailTarget = (typeof SYSTEM_FOLDERS)[number]

export function getOfflineStorageDefaultTimeRangeDays(accountType: AccountType): number {
	return accountType === AccountType.PAID ? PAID_OFFLINE_STORAGE_DEFAULT_TIME_RANGE_DAYS : FREE_OFFLINE_STORAGE_DEFAULT_TIME_RANGE_DAYS
}

/**
 * Gets the current date defined in the global `Const` object for testing purposes.
 * If null, fall back to the given parameter which defaults to `new Date()`
 */
export function getCurrentDate(fallback = new Date()) {
	return Const.CURRENT_DATE ?? fallback
}
