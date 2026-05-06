// @bundleInto:common

import * as restError from "@tutao/rest-client/error"
import { SuspensionError } from "../../common-min/SuspensionError"
import { LoginIncompleteError } from "@tutao/network"
import { CryptoError, SessionKeyNotFoundError } from "@tutao/crypto"
import { SseError } from "../../common-min/SseError"
import { InvalidModelError, ProgrammingError } from "@tutao/app-env"
import { RecipientsNotFoundError } from "@tutao/network"
import { RecipientNotResolvedError } from "@tutao/network"
import { OfflineDbClosedError } from "../../common-min/OfflineDbClosedError"
import { OutOfSyncError } from "@tutao/local-store"
import { DbError } from "../../common-min/DbError"
import { IndexingNotSupportedError } from "../../common-min/IndexingNotSupportedError"
import { QuotaExceededError } from "../../common-min/QuotaExceededError"
import { CancelledError } from "@tutao/app-env"
import { FileOpenError } from "../../common-min/FileOpenError"
import { DeviceStorageUnavailableError } from "../../common-min/DeviceStorageUnavailableError"
import { MailBodyTooLargeError } from "../../common-min/MailBodyTooLargeError"
import { ImportError } from "../../common-min/ImportError"
import { WebauthnError } from "../../common-min/WebauthnError"
import { PermissionError } from "../../common-min/PermissionError"
import { FileNotFoundError } from "../../common-min/FileNotFoundError"
import { CredentialAuthenticationError } from "../../common-min/CredentialAuthenticationError"
import { KeyPermanentlyInvalidatedError } from "../../common-min/KeyPermanentlyInvalidatedError"
import { ParserError } from "../../common-min/ParserCombinator"
import { ContactStoreError } from "../../common-min/ContactStoreError"
import { MobilePaymentError } from "../../common-min/MobilePaymentError"
import { MailImportError } from "../../common-min/MailImportError"
import { ExportError } from "../../common-min/ExportError"
import { KeyVerificationMismatchError } from "@tutao/network"
import { ServerModelsUnavailableError } from "@tutao/instance-pipeline"
import { AppLockAuthenticationError } from "../../common-min/AppLockAuthenticationError"
import { MoveCycleError } from "../../common-min/MoveCycleError"
import { MoveToTrashError } from "../../common-min/MoveToTrashError"
import { MoveDestinationIsSourceError } from "../../common-min/MoveDestinationIsSourceError"

// If importing fails it is a good idea to adjust the chunking to bundle the error into common

/**
 * This maps the errors from their names to their constructors.
 * This is needed generally when errors cross IPC boundaries and more specifically when we want to map native errors to
 * our error classes.
 *
 * All errors that cross IPC boundaries should be added here.
 */
const ErrorNameToType = {
	ConnectionError: restError.ConnectionError,
	BadRequestError: restError.BadRequestError,
	NotAuthenticatedError: restError.NotAuthenticatedError,
	SessionExpiredError: restError.SessionExpiredError,
	NotAuthorizedError: restError.NotAuthorizedError,
	NotFoundError: restError.NotFoundError,
	MethodNotAllowedError: restError.MethodNotAllowedError,
	PreconditionFailedError: restError.PreconditionFailedError,
	LockedError: restError.LockedError,
	TooManyRequestsError: restError.TooManyRequestsError,
	AccessDeactivatedError: restError.AccessDeactivatedError,
	AccessExpiredError: restError.AccessExpiredError,
	AccessBlockedError: restError.TooManyRequestsError,
	InvalidDataError: restError.TooManyRequestsError,
	InvalidSoftwareVersionError: restError.TooManyRequestsError,
	LimitReachedError: restError.TooManyRequestsError,
	InternalServerError: restError.TooManyRequestsError,
	BadGatewayError: restError.TooManyRequestsError,
	ResourceError: restError.TooManyRequestsError,
	RequestTimeoutError: restError.RequestTimeoutError,
	InsufficientStorageError: restError.TooManyRequestsError,
	CryptoError,
	SessionKeyNotFoundError,
	SseError,
	ProgrammingError,
	RecipientsNotFoundError,
	RecipientNotResolvedError,
	OfflineDbClosedError,
	ServerModelsUnavailableError,
	InvalidModelError,
	OutOfSyncError,
	ServiceUnavailableError: restError.TooManyRequestsError,
	DbError,
	IndexingNotSupportedError,
	QuotaExceededError,
	CancelledError,
	FileOpenError,
	PayloadTooLargeError: restError.TooManyRequestsError,
	DeviceStorageUnavailableError,
	MailBodyTooLargeError,
	ImportError,
	ExportError,
	WebauthnError,
	SuspensionError,
	LoginIncompleteError,
	ParserError,
	KeyPermanentlyInvalidatedError,
	MailImportError,
	KeyVerificationMismatchError,
	MoveCycleError,
	MoveToTrashError,
	MoveDestinationIsSourceError,
	Error,
	"java.net.SocketTimeoutException": restError.ConnectionError,
	"java.net.SocketException": restError.ConnectionError,
	"java.net.ConnectException": restError.ConnectionError,
	"javax.net.ssl.SSLException": restError.ConnectionError,
	"javax.net.ssl.SSLHandshakeException": restError.ConnectionError,
	"java.io.EOFException": restError.ConnectionError,
	"java.net.UnknownHostException": restError.ConnectionError,
	"java.lang.SecurityException": PermissionError,
	"java.io.FileNotFoundException": FileNotFoundError,
	"de.tutao.tutashared.CryptoError": CryptoError,
	// Android app exception class name
	"de.tutao.tutashared.TutCrypto": CryptoError,
	// iOS app crypto error domain
	"android.content.ActivityNotFoundException": FileOpenError,
	"de.tutao.tutashared.TutFileViewer": FileOpenError,
	NSURLErrorDomain: restError.ConnectionError,
	NSCocoaErrorDomain: Error,
	"de.tutao.tutashared.CredentialAuthenticationException": CredentialAuthenticationError,
	"de.tutao.tutashared.AppLockAuthenticationException": AppLockAuthenticationError,
	"android.security.keystore.KeyPermanentlyInvalidatedException": KeyPermanentlyInvalidatedError,
	"de.tutao.tutashared.KeyPermanentlyInvalidatedError": KeyPermanentlyInvalidatedError,
	"de.tutao.tutashared.CredentialAuthenticationError": CredentialAuthenticationError,
	"de.tutao.tutashared.offline.OfflineDbClosedError": OfflineDbClosedError,
	"de.tutao.tutashared.CancelledError": CancelledError,
	"de.tutao.tutanota.webauthn.WebauthnError": WebauthnError,
	"de.tutao.tutanota.Webauthn": WebauthnError,
	"de.tutao.tutashared.PermissionError": PermissionError,
	"de.tutao.tutashared.ContactStoreError": ContactStoreError,
	"de.tutao.tutanota.MobilePayment": MobilePaymentError,
}

export function isSecurityError(e: any): boolean {
	return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR)
}

export function isNotSupportedError(e: any): boolean {
	return e instanceof DOMException && (e.name === "NotSupportedError" || e.code === e.NOT_SUPPORTED_ERR)
}

/**
 * Convert a plain object to a class matching it's {@code name} field.
 */
export function objToError(o: Record<string, any>): Error {
	// @ts-ignore
	let errorType = ErrorNameToType[o.name]
	let e = (errorType != null ? new errorType(o.message) : new Error(o.message)) as any
	e.name = o.name
	e.stack = o.stack || e.stack
	e.data = o.data
	return e
}
