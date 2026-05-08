// This is an automatically generated file, please do not edit by hand!
		
import { TypeRef } from "../../meta/TypeRef.js"


export type KeyPair = {
	_type: TypeRef<KeyPair>;
	_original?: KeyPair

	_id: Id;
	pubRsaKey: null | Uint8Array;
	symEncPrivRsaKey: null | Uint8Array;
	pubEccKey: null | Uint8Array;
	symEncPrivEccKey: null | Uint8Array;
	pubKyberKey: null | Uint8Array;
	symEncPrivKyberKey: null | Uint8Array;

	signature: null | PublicKeySignature;
}
export type Group = {
	_type: TypeRef<Group>;
	_original?: Group

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	type: NumberString;
	adminGroupEncGKey: null | Uint8Array;
	enabled: boolean;
	_ownerGroup: null | Id;
	external: boolean;
	adminGroupKeyVersion: null | NumberString;
	groupKeyVersion: NumberString;

	currentKeys: null | KeyPair;
	admin: null | Id;
	user: null | Id;
	customer: null | Id;
	groupInfo: IdTuple;
	invitations: Id;
	members: Id;
	archives: ArchiveType[];
	storageCounter: null | Id;
	formerGroupKeys: GroupKeysRef;
	pubAdminGroupEncGKey: null | PubEncKeyData;
	identityKeyPair: null | IdentityKeyPair;
}
export type GroupInfo = {
	_type: TypeRef<GroupInfo>;
	_errors: Object;
	_original?: GroupInfo

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_listEncSessionKey: null | Uint8Array;
	name: string;
	mailAddress: null | string;
	created: Date;
	deleted: null | Date;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	groupType: null | NumberString;
	_ownerKeyVersion: null | NumberString;

	group: Id;
	mailAddressAliases: MailAddressAlias[];
}
export type GroupMembership = {
	_type: TypeRef<GroupMembership>;
	_original?: GroupMembership

	_id: Id;
	symEncGKey: Uint8Array;
	admin: boolean;
	groupType: null | NumberString;
	capability: null | NumberString;
	groupKeyVersion: NumberString;
	symKeyVersion: NumberString;

	group: Id;
	groupInfo: IdTuple;
	groupMember: IdTuple;
}
export type Customer = {
	_type: TypeRef<Customer>;
	_original?: Customer

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	type: NumberString;
	approvalStatus: NumberString;
	_ownerGroup: null | Id;
	orderProcessingAgreementNeeded: boolean;
	businessUse: boolean;

	adminGroup: Id;
	customerGroup: Id;
	adminGroups: Id;
	customerGroups: Id;
	userGroups: Id;
	teamGroups: Id;
	customerInfo: IdTuple;
	properties: null | Id;
	serverProperties: null | Id;
	userAreaGroups: null | UserAreaGroups;
	auditLog: null | AuditLogRef;
	customizations: Feature[];
	whitelabelParent: null | WhitelabelParent;
	whitelabelChildren: null | WhitelabelChildrenRef;
	orderProcessingAgreement: null | IdTuple;
	rejectedSenders: null | RejectedSendersRef;
	referralCode: null | Id;
}
export type AuthenticatedDevice = {
	_type: TypeRef<AuthenticatedDevice>;
	_original?: AuthenticatedDevice

	_id: Id;
	authType: NumberString;
	deviceToken: string;
	deviceKey: Uint8Array;
}
export type Login = {
	_type: TypeRef<Login>;
	_original?: Login

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	time: Date;
	_ownerGroup: null | Id;
}
export type SecondFactorAuthentication = {
	_type: TypeRef<SecondFactorAuthentication>;
	_original?: SecondFactorAuthentication

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	code: string;
	verifyCount: NumberString;
	finished: boolean;
	service: string;
	_ownerGroup: null | Id;
}
export type VariableExternalAuthInfo = {
	_type: TypeRef<VariableExternalAuthInfo>;
	_original?: VariableExternalAuthInfo

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	loggedInVerifier: null | Uint8Array;
	loggedInTimestamp: null | Date;
	loggedInIpAddressHash: null | Uint8Array;
	sentCount: NumberString;
	lastSentTimestamp: Date;
	authUpdateCounter: NumberString;
	_ownerGroup: null | Id;
}
export type UserExternalAuthInfo = {
	_type: TypeRef<UserExternalAuthInfo>;
	_original?: UserExternalAuthInfo

	_id: Id;
	autoAuthenticationId: Id;
	latestSaltHash: null | Uint8Array;
	autoTransmitPassword: null | string;
	authUpdateCounter: NumberString;

	variableAuthInfo: Id;
}
export type User = {
	_type: TypeRef<User>;
	_original?: User

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	salt: null | Uint8Array;
	verifier: Uint8Array;
	accountType: NumberString;
	enabled: boolean;
	_ownerGroup: null | Id;
	requirePasswordUpdate: boolean;
	kdfVersion: NumberString;

	userGroup: GroupMembership;
	memberships: GroupMembership[];
	authenticatedDevices: AuthenticatedDevice[];
	externalAuthInfo: null | UserExternalAuthInfo;
	customer: null | Id;
	successfulLogins: Id;
	failedLogins: Id;
	secondFactorAuthentications: Id;
	pushIdentifierList: null | PushIdentifierList;
	auth: null | UserAuthentication;
	alarmInfoList: null | UserAlarmInfoListType;
}
export type ExternalUserReference = {
	_type: TypeRef<ExternalUserReference>;
	_original?: ExternalUserReference

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;

	user: Id;
	userGroup: Id;
}
export type GroupRoot = {
	_type: TypeRef<GroupRoot>;
	_original?: GroupRoot

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;

	externalGroupInfos: Id;
	externalUserReferences: Id;
	externalUserAreaGroupInfos: null | UserAreaGroups;
}
export type BucketPermission = {
	_type: TypeRef<BucketPermission>;
	_original?: BucketPermission

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	type: NumberString;
	symEncBucketKey: null | Uint8Array;
	pubEncBucketKey: null | Uint8Array;
	pubKeyVersion: null | NumberString;
	_ownerGroup: null | Id;
	ownerEncBucketKey: null | Uint8Array;
	protocolVersion: NumberString;
	ownerKeyVersion: null | NumberString;
	symKeyVersion: null | NumberString;
	senderKeyVersion: null | NumberString;

	group: Id;
}
export type Bucket = {
	_type: TypeRef<Bucket>;
	_original?: Bucket

	_id: Id;

	bucketPermissions: Id;
}
export type Permission = {
	_type: TypeRef<Permission>;
	_original?: Permission

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	type: NumberString;
	symEncSessionKey: null | Uint8Array;
	bucketEncSessionKey: null | Uint8Array;
	ops: null | string;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	listElementTypeId: null | NumberString;
	listElementApplication: null | string;
	_ownerKeyVersion: null | NumberString;
	symKeyVersion: null | NumberString;

	group: null | Id;
	bucket: null | Bucket;
}
export type AccountingInfo = {
	_type: TypeRef<AccountingInfo>;
	_errors: Object;
	_original?: AccountingInfo

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	lastInvoiceTimestamp: null | Date;
	lastInvoiceNbrOfSentSms: NumberString;
	invoiceName: string;
	invoiceAddress: string;
	invoiceCountry: null | string;
	secondCountryInfo: NumberString;
	invoiceVatIdNo: string;
	paymentMethod: null | NumberString;
	paymentMethodInfo: null | string;
	paymentInterval: NumberString;
	paymentProviderCustomerId: null | string;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	paymentAccountIdentifier: null | string;
	paypalBillingAgreement: null | string;
	_modified: Date;
	_ownerKeyVersion: null | NumberString;
	lastUsedOffer: null | string;

	invoiceInfo: null | Id;
	appStoreSubscription: null | IdTuple;
}
export type CustomerInfo = {
	_type: TypeRef<CustomerInfo>;
	_original?: CustomerInfo

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	company: null | string;
	domain: string;
	creationTime: Date;
	testEndTime: null | Date;
	activationTime: null | Date;
	registrationMailAddress: string;
	deletionTime: null | Date;
	deletionReason: null | string;
	promotionStorageCapacity: NumberString;
	source: string;
	promotionEmailAliases: NumberString;
	usedSharedEmailAliases: NumberString;
	_ownerGroup: null | Id;
	includedEmailAliases: NumberString;
	includedStorageCapacity: NumberString;
	erased: boolean;
	perUserStorageCapacity: NumberString;
	perUserAliasCount: NumberString;
	plan: NumberString;
	promotionId: null | string;
	confirmedHuman: boolean;

	customer: Id;
	accountingInfo: Id;
	domainInfos: DomainInfo[];
	bookings: null | BookingsRef;
	takeoverCustomer: null | Id;
	giftCards: null | GiftCardsRef;
	terminationRequest: null | IdTuple;
	referredBy: null | Id;
	customPlan: null | PlanConfiguration;
	supportInfo: null | Id;
	managedByPartner: null | Id;
	partnerManagedCustomers: null | Id;
}
export type SentGroupInvitation = {
	_type: TypeRef<SentGroupInvitation>;
	_original?: SentGroupInvitation

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	inviteeMailAddress: string;
	capability: NumberString;

	sharedGroup: Id;
	receivedInvitation: null | IdTuple;
}
export type MailAddressToGroup = {
	_type: TypeRef<MailAddressToGroup>;
	_original?: MailAddressToGroup

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;

	internalGroup: null | Id;
}
export type GroupMember = {
	_type: TypeRef<GroupMember>;
	_original?: GroupMember

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	capability: null | NumberString;

	userGroupInfo: IdTuple;
	group: Id;
	user: Id;
}
export type RootInstance = {
	_type: TypeRef<RootInstance>;
	_original?: RootInstance

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	reference: Id;
	_ownerGroup: null | Id;
}
export type VersionInfo = {
	_type: TypeRef<VersionInfo>;
	_original?: VersionInfo

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	app: string;
	type: NumberString;
	referenceList: null | Id;
	timestamp: Date;
	operation: string;
	versionData: null | Uint8Array;
	_ownerGroup: null | Id;

	author: Id;
	authorGroupInfo: IdTuple;
}
export type SystemKeysReturn = {
	_type: TypeRef<SystemKeysReturn>;
	_original?: SystemKeysReturn

	_format: NumberString;
	systemAdminPubRsaKey: null | Uint8Array;
	systemAdminPubKeyVersion: NumberString;
	freeGroupKey: Uint8Array;
	premiumGroupKey: Uint8Array;
	systemAdminPubEccKey: null | Uint8Array;
	systemAdminPubKyberKey: null | Uint8Array;
	freeGroupKeyVersion: NumberString;
	premiumGroupKeyVersion: NumberString;

	freeGroup: null | Id;
	premiumGroup: null | Id;
}
export type RegistrationServiceData = {
	_type: TypeRef<RegistrationServiceData>;
	_original?: RegistrationServiceData

	_format: NumberString;
	state: NumberString;
	source: null | string;
}
export type RegistrationReturn = {
	_type: TypeRef<RegistrationReturn>;
	_original?: RegistrationReturn

	_format: NumberString;
	authToken: string;
}
export type SendRegistrationCodeData = {
	_type: TypeRef<SendRegistrationCodeData>;
	_original?: SendRegistrationCodeData

	_format: NumberString;
	authToken: string;
	language: string;
	accountType: NumberString;
	mobilePhoneNumber: string;
}
export type SendRegistrationCodeReturn = {
	_type: TypeRef<SendRegistrationCodeReturn>;
	_original?: SendRegistrationCodeReturn

	_format: NumberString;
	authToken: string;
}
export type VerifyRegistrationCodeData = {
	_type: TypeRef<VerifyRegistrationCodeData>;
	_original?: VerifyRegistrationCodeData

	_format: NumberString;
	authToken: string;
	code: string;
}
export type UserDataDelete = {
	_type: TypeRef<UserDataDelete>;
	_original?: UserDataDelete

	_format: NumberString;
	restore: boolean;
	date: null | Date;

	user: Id;
}
export type PublicKeyGetIn = {
	_type: TypeRef<PublicKeyGetIn>;
	_original?: PublicKeyGetIn

	_format: NumberString;
	identifier: string;
	version: null | NumberString;
	identifierType: NumberString;
}
export type PublicKeyGetOut = {
	_type: TypeRef<PublicKeyGetOut>;
	_original?: PublicKeyGetOut

	_format: NumberString;
	pubRsaKey: null | Uint8Array;
	pubKeyVersion: NumberString;
	pubEccKey: null | Uint8Array;
	pubKyberKey: null | Uint8Array;

	signature: null | PublicKeySignature;
}
export type SaltData = {
	_type: TypeRef<SaltData>;
	_original?: SaltData

	_format: NumberString;
	mailAddress: string;
}
export type SaltReturn = {
	_type: TypeRef<SaltReturn>;
	_original?: SaltReturn

	_format: NumberString;
	salt: Uint8Array;
	kdfVersion: NumberString;
}
export type AutoLoginDataGet = {
	_type: TypeRef<AutoLoginDataGet>;
	_original?: AutoLoginDataGet

	_format: NumberString;
	deviceToken: string;

	userId: Id;
}
export type AutoLoginDataDelete = {
	_type: TypeRef<AutoLoginDataDelete>;
	_original?: AutoLoginDataDelete

	_format: NumberString;
	deviceToken: string;
}
export type AutoLoginDataReturn = {
	_type: TypeRef<AutoLoginDataReturn>;
	_original?: AutoLoginDataReturn

	_format: NumberString;
	deviceKey: Uint8Array;
}
export type AutoLoginPostReturn = {
	_type: TypeRef<AutoLoginPostReturn>;
	_original?: AutoLoginPostReturn

	_format: NumberString;
	deviceToken: string;
}
export type UpdatePermissionKeyData = {
	_type: TypeRef<UpdatePermissionKeyData>;
	_original?: UpdatePermissionKeyData

	_format: NumberString;
	ownerEncSessionKey: Uint8Array;
	ownerKeyVersion: NumberString;

	permission: IdTuple;
	bucketPermission: IdTuple;
}
export type EntityUpdate = {
	_type: TypeRef<EntityUpdate>;
	_original?: EntityUpdate

	_id: Id;
	application: string;
	instanceListId: string;
	instanceId: string;
	operation: NumberString;
	typeId: NumberString;
	instance: null | string;
	blobInstance: null | string;

	patch: null | PatchList;
}
export type Version = {
	_type: TypeRef<Version>;
	_original?: Version

	_id: Id;
	version: Id;
	timestamp: Date;
	operation: string;

	author: Id;
	authorGroupInfo: IdTuple;
}
export type VersionData = {
	_type: TypeRef<VersionData>;
	_original?: VersionData

	_format: NumberString;
	application: string;
	typeId: NumberString;
	id: Id;
	listId: null | Id;
}
export type VersionReturn = {
	_type: TypeRef<VersionReturn>;
	_original?: VersionReturn

	_format: NumberString;

	versions: Version[];
}
export type MembershipAddData = {
	_type: TypeRef<MembershipAddData>;
	_original?: MembershipAddData

	_format: NumberString;
	symEncGKey: Uint8Array;
	symKeyVersion: NumberString;
	groupKeyVersion: NumberString;

	user: Id;
	group: Id;
}
export type ChangePasswordPostIn = {
	_type: TypeRef<ChangePasswordPostIn>;
	_original?: ChangePasswordPostIn

	_format: NumberString;
	verifier: Uint8Array;
	salt: Uint8Array;
	pwEncUserGroupKey: Uint8Array;
	code: null | string;
	oldVerifier: null | Uint8Array;
	recoverCodeVerifier: null | Uint8Array;
	kdfVersion: NumberString;
	userGroupKeyVersion: NumberString;
}
export type SecondFactorAuthData = {
	_type: TypeRef<SecondFactorAuthData>;
	_original?: SecondFactorAuthData

	_format: NumberString;
	type: null | NumberString;
	otpCode: null | NumberString;

	u2f: null | U2fResponseData;
	session: null | IdTuple;
	webauthn: null | WebauthnResponseData;
}
export type SecondFactorAuthAllowedReturn = {
	_type: TypeRef<SecondFactorAuthAllowedReturn>;
	_original?: SecondFactorAuthAllowedReturn

	_format: NumberString;
	allowed: boolean;
}
export type ResetPasswordPostIn = {
	_type: TypeRef<ResetPasswordPostIn>;
	_original?: ResetPasswordPostIn

	_format: NumberString;
	verifier: Uint8Array;
	salt: Uint8Array;
	pwEncUserGroupKey: Uint8Array;
	kdfVersion: NumberString;
	userGroupKeyVersion: NumberString;

	user: Id;
}
export type DomainMailAddressAvailabilityData = {
	_type: TypeRef<DomainMailAddressAvailabilityData>;
	_original?: DomainMailAddressAvailabilityData

	_format: NumberString;
	mailAddress: string;
}
export type DomainMailAddressAvailabilityReturn = {
	_type: TypeRef<DomainMailAddressAvailabilityReturn>;
	_original?: DomainMailAddressAvailabilityReturn

	_format: NumberString;
	available: boolean;
}
export type PushIdentifier = {
	_type: TypeRef<PushIdentifier>;
	_errors: Object;
	_original?: PushIdentifier

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_owner: Id;
	_area: NumberString;
	pushServiceType: NumberString;
	identifier: string;
	language: string;
	_ownerGroup: null | Id;
	lastNotificationDate: null | Date;
	disabled: boolean;
	_ownerEncSessionKey: null | Uint8Array;
	displayName: string;
	lastUsageTime: Date;
	_ownerKeyVersion: null | NumberString;
	app: NumberString;
}
export type PushIdentifierList = {
	_type: TypeRef<PushIdentifierList>;
	_original?: PushIdentifierList

	_id: Id;

	list: Id;
}
export type DeleteCustomerData = {
	_type: TypeRef<DeleteCustomerData>;
	_original?: DeleteCustomerData

	_format: NumberString;
	undelete: boolean;
	formattedReason: null | string;
	takeoverMailAddress: null | string;
	authVerifier: null | Uint8Array;
	reason: null | NumberString;

	customer: Id;
	surveyData: null | SurveyData;
	abuseDeactivationInfos: AbuseInfo[];
}
export type CustomerProperties = {
	_type: TypeRef<CustomerProperties>;
	_original?: CustomerProperties

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	externalUserWelcomeMessage: string;
	lastUpgradeReminder: null | Date;
	_ownerGroup: null | Id;
	usageDataOptedOut: boolean;
	requireTwoFactor: boolean;

	smallLogo: null | File;
	bigLogo: null | File;
	notificationMailTemplates: NotificationMailTemplate[];
}
export type ExternalPropertiesReturn = {
	_type: TypeRef<ExternalPropertiesReturn>;
	_original?: ExternalPropertiesReturn

	_format: NumberString;
	message: string;
	accountType: NumberString;

	smallLogo: null | File;
	bigLogo: null | File;
}
export type RegistrationCaptchaServiceData = {
	_type: TypeRef<RegistrationCaptchaServiceData>;
	_original?: RegistrationCaptchaServiceData

	_format: NumberString;
	token: string;
	visualChallengeResponse: null | string;
	audioChallengeResponse: null | string;
}
export type RegistrationCaptchaServiceReturn = {
	_type: TypeRef<RegistrationCaptchaServiceReturn>;
	_original?: RegistrationCaptchaServiceReturn

	_format: NumberString;
	token: string;
	challenge: null | Uint8Array;

	visualChallenge: null | CaptchaChallenge;
	audioChallenge: null | CaptchaChallenge;
}
export type MailAddressAlias = {
	_type: TypeRef<MailAddressAlias>;
	_original?: MailAddressAlias

	_id: Id;
	mailAddress: string;
	enabled: boolean;
}
export type MailAddressAliasServiceData = {
	_type: TypeRef<MailAddressAliasServiceData>;
	_original?: MailAddressAliasServiceData

	_format: NumberString;
	mailAddress: string;

	group: Id;
}
export type MailAddressAliasServiceReturn = {
	_type: TypeRef<MailAddressAliasServiceReturn>;
	_original?: MailAddressAliasServiceReturn

	_format: NumberString;
	nbrOfFreeAliases: NumberString;
	totalAliases: NumberString;
	usedAliases: NumberString;
	enabledAliases: NumberString;
}
export type DomainInfo = {
	_type: TypeRef<DomainInfo>;
	_original?: DomainInfo

	_id: Id;
	domain: string;

	catchAllMailGroup: null | Id;
	whitelabelConfig: null | Id;
}
export type BookingItem = {
	_type: TypeRef<BookingItem>;
	_original?: BookingItem

	_id: Id;
	featureType: NumberString;
	currentCount: NumberString;
	maxCount: NumberString;
	totalInvoicedCount: NumberString;
	currentInvoicedCount: NumberString;
	price: NumberString;
	priceType: NumberString;
}
export type Booking = {
	_type: TypeRef<Booking>;
	_original?: Booking

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_owner: Id;
	_area: NumberString;
	createDate: Date;
	paymentMonths: NumberString;
	endDate: null | Date;
	paymentInterval: NumberString;
	_ownerGroup: null | Id;
	bonusMonth: NumberString;

	items: BookingItem[];
}
export type BookingsRef = {
	_type: TypeRef<BookingsRef>;
	_original?: BookingsRef

	_id: Id;

	items: Id;
}
export type StringWrapper = {
	_type: TypeRef<StringWrapper>;
	_original?: StringWrapper

	_id: Id;
	value: string;
}
export type CustomDomainReturn = {
	_type: TypeRef<CustomDomainReturn>;
	_original?: CustomDomainReturn

	_format: NumberString;
	validationResult: NumberString;

	invalidDnsRecords: StringWrapper[];
}
export type CustomDomainData = {
	_type: TypeRef<CustomDomainData>;
	_original?: CustomDomainData

	_format: NumberString;
	domain: string;

	catchAllMailGroup: null | Id;
}
export type InvoiceInfo = {
	_type: TypeRef<InvoiceInfo>;
	_original?: InvoiceInfo

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	specialPriceUserTotal: null | NumberString;
	specialPriceUserSingle: null | NumberString;
	publishInvoices: boolean;
	_ownerGroup: null | Id;
	specialPriceBrandingPerUser: null | NumberString;
	specialPriceSharedGroupSingle: null | NumberString;
	specialPriceContactFormSingle: null | NumberString;
	specialPriceSharingPerUser: null | NumberString;
	reminderState: NumberString;
	extendedPeriodOfPaymentDays: NumberString;
	persistentPaymentPeriodExtension: boolean;
	specialPriceBusinessPerUser: null | NumberString;
	discountPercentage: null | NumberString;

	paymentErrorInfo: null | PaymentErrorInfo;
}
export type SwitchAccountTypePostIn = {
	_type: TypeRef<SwitchAccountTypePostIn>;
	_original?: SwitchAccountTypePostIn

	_format: NumberString;
	accountType: NumberString;
	date: null | Date;
	plan: NumberString;
	customer: null | Id;
	specialPriceUserSingle: null | NumberString;
	app: null | NumberString;

	referralCode: null | Id;
	surveyData: null | SurveyData;
}
export type MailAddressAliasServiceDataDelete = {
	_type: TypeRef<MailAddressAliasServiceDataDelete>;
	_original?: MailAddressAliasServiceDataDelete

	_format: NumberString;
	mailAddress: string;
	restore: boolean;

	group: Id;
}
export type PaymentDataServiceGetReturn = {
	_type: TypeRef<PaymentDataServiceGetReturn>;
	_original?: PaymentDataServiceGetReturn

	_format: NumberString;
	loginUrl: string;
}
export type PaymentDataServicePutData = {
	_type: TypeRef<PaymentDataServicePutData>;
	_errors: Object;
	_original?: PaymentDataServicePutData

	_format: NumberString;
	invoiceName: string;
	invoiceAddress: string;
	invoiceCountry: string;
	invoiceVatIdNo: string;
	paymentMethod: NumberString;
	paymentMethodInfo: null | string;
	paymentInterval: NumberString;
	paymentToken: null | string;
	confirmedCountry: null | string;

	creditCard: null | CreditCard;
}
export type PaymentDataServicePutReturn = {
	_type: TypeRef<PaymentDataServicePutReturn>;
	_original?: PaymentDataServicePutReturn

	_format: NumberString;
	result: NumberString;

	braintree3dsRequest: null | Braintree3ds2Request;
}
export type PriceRequestData = {
	_type: TypeRef<PriceRequestData>;
	_original?: PriceRequestData

	_id: Id;
	featureType: NumberString;
	count: NumberString;
	business: null | boolean;
	paymentInterval: null | NumberString;
	accountType: null | NumberString;
	reactivate: boolean;
}
export type PriceServiceData = {
	_type: TypeRef<PriceServiceData>;
	_original?: PriceServiceData

	_format: NumberString;
	date: null | Date;

	priceRequest: null | PriceRequestData;
}
export type PriceItemData = {
	_type: TypeRef<PriceItemData>;
	_original?: PriceItemData

	_id: Id;
	featureType: NumberString;
	count: NumberString;
	price: NumberString;
	singleType: boolean;
}
export type PriceData = {
	_type: TypeRef<PriceData>;
	_original?: PriceData

	_id: Id;
	price: NumberString;
	taxIncluded: boolean;
	paymentInterval: NumberString;

	items: PriceItemData[];
}
export type PriceServiceReturn = {
	_type: TypeRef<PriceServiceReturn>;
	_original?: PriceServiceReturn

	_format: NumberString;
	periodEndDate: Date;
	currentPeriodAddedPrice: null | NumberString;

	currentPriceThisPeriod: null | PriceData;
	currentPriceNextPeriod: null | PriceData;
	futurePriceNextPeriod: null | PriceData;
}
export type MembershipRemoveData = {
	_type: TypeRef<MembershipRemoveData>;
	_original?: MembershipRemoveData

	_format: NumberString;

	user: Id;
	group: Id;
}
export type File = {
	_type: TypeRef<File>;
	_original?: File

	_id: Id;
	name: string;
	mimeType: string;
	data: Uint8Array;
}
export type EmailSenderListElement = {
	_type: TypeRef<EmailSenderListElement>;
	_original?: EmailSenderListElement

	_id: Id;
	hashedValue: string;
	value: string;
	type: NumberString;
	field: NumberString;
}
export type CustomerServerProperties = {
	_type: TypeRef<CustomerServerProperties>;
	_errors: Object;
	_original?: CustomerServerProperties

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	requirePasswordUpdateAfterReset: boolean;
	saveEncryptedIpAddressInSession: boolean;
	_ownerKeyVersion: null | NumberString;

	emailSenderList: EmailSenderListElement[];
}
export type CreateCustomerServerPropertiesData = {
	_type: TypeRef<CreateCustomerServerPropertiesData>;
	_original?: CreateCustomerServerPropertiesData

	_format: NumberString;
	adminGroupEncSessionKey: Uint8Array;
	adminGroupKeyVersion: NumberString;
}
export type CreateCustomerServerPropertiesReturn = {
	_type: TypeRef<CreateCustomerServerPropertiesReturn>;
	_original?: CreateCustomerServerPropertiesReturn

	_format: NumberString;

	id: Id;
}
export type UserAreaGroups = {
	_type: TypeRef<UserAreaGroups>;
	_original?: UserAreaGroups

	_id: Id;

	list: Id;
}
export type DebitServicePutData = {
	_type: TypeRef<DebitServicePutData>;
	_original?: DebitServicePutData

	_format: NumberString;
}
export type EntityEventBatch = {
	_type: TypeRef<EntityEventBatch>;
	_original?: EntityEventBatch

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;

	events: EntityUpdate[];
}
export type AuditLogEntry = {
	_type: TypeRef<AuditLogEntry>;
	_errors: Object;
	_original?: AuditLogEntry

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	actorMailAddress: string;
	actorIpAddress: null | string;
	action: string;
	modifiedEntity: string;
	date: Date;
	_ownerKeyVersion: null | NumberString;

	groupInfo: null | IdTuple;
	modifiedGroupInfo: null | IdTuple;
}
export type AuditLogRef = {
	_type: TypeRef<AuditLogRef>;
	_original?: AuditLogRef

	_id: Id;

	items: Id;
}
export type WhitelabelConfig = {
	_type: TypeRef<WhitelabelConfig>;
	_original?: WhitelabelConfig

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	jsonTheme: string;
	metaTags: string;
	germanLanguageCode: null | string;
	imprintUrl: null | string;
	privacyStatementUrl: null | string;
	whitelabelCode: string;

	bootstrapCustomizations: BootstrapFeature[];
	whitelabelRegistrationDomains: StringWrapper[];
}
export type BrandingDomainData = {
	_type: TypeRef<BrandingDomainData>;
	_original?: BrandingDomainData

	_format: NumberString;
	domain: string;
	sessionEncPemCertificateChain: null | Uint8Array;
	sessionEncPemPrivateKey: null | Uint8Array;
	systemAdminPubEncSessionKey: Uint8Array;
	systemAdminPublicProtocolVersion: NumberString;
	systemAdminPubKeyVersion: NumberString;
}
export type BrandingDomainDeleteData = {
	_type: TypeRef<BrandingDomainDeleteData>;
	_original?: BrandingDomainDeleteData

	_format: NumberString;
	domain: string;
}
export type U2fRegisteredDevice = {
	_type: TypeRef<U2fRegisteredDevice>;
	_original?: U2fRegisteredDevice

	_id: Id;
	keyHandle: Uint8Array;
	appId: string;
	publicKey: Uint8Array;
	counter: NumberString;
	compromised: boolean;
}
export type SecondFactor = {
	_type: TypeRef<SecondFactor>;
	_original?: SecondFactor

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	type: NumberString;
	name: string;
	otpSecret: null | Uint8Array;

	u2f: null | U2fRegisteredDevice;
}
export type U2fKey = {
	_type: TypeRef<U2fKey>;
	_original?: U2fKey

	_id: Id;
	keyHandle: Uint8Array;
	appId: string;

	secondFactor: IdTuple;
}
export type U2fChallenge = {
	_type: TypeRef<U2fChallenge>;
	_original?: U2fChallenge

	_id: Id;
	challenge: Uint8Array;

	keys: U2fKey[];
}
export type Challenge = {
	_type: TypeRef<Challenge>;
	_original?: Challenge

	_id: Id;
	type: NumberString;

	u2f: null | U2fChallenge;
	otp: null | OtpChallenge;
}
export type Session = {
	_type: TypeRef<Session>;
	_errors: Object;
	_original?: Session

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	clientIdentifier: string;
	loginTime: Date;
	loginIpAddress: null | string;
	lastAccessTime: Date;
	accessKey: null | Uint8Array;
	state: NumberString;
	_ownerKeyVersion: null | NumberString;

	challenges: Challenge[];
	user: Id;
}
export type UserAuthentication = {
	_type: TypeRef<UserAuthentication>;
	_original?: UserAuthentication

	_id: Id;

	sessions: Id;
	secondFactors: Id;
	recoverCode: null | Id;
}
export type CreateSessionData = {
	_type: TypeRef<CreateSessionData>;
	_original?: CreateSessionData

	_format: NumberString;
	mailAddress: null | string;
	authVerifier: null | string;
	clientIdentifier: string;
	accessKey: null | Uint8Array;
	authToken: null | string;
	recoverCodeVerifier: null | string;

	user: null | Id;
}
export type CreateSessionReturn = {
	_type: TypeRef<CreateSessionReturn>;
	_original?: CreateSessionReturn

	_format: NumberString;
	accessToken: string;

	challenges: Challenge[];
	user: Id;
}
export type U2fResponseData = {
	_type: TypeRef<U2fResponseData>;
	_original?: U2fResponseData

	_id: Id;
	keyHandle: string;
	clientData: string;
	signatureData: string;
}
export type SecondFactorAuthGetData = {
	_type: TypeRef<SecondFactorAuthGetData>;
	_original?: SecondFactorAuthGetData

	_format: NumberString;
	accessToken: string;
}
export type SecondFactorAuthGetReturn = {
	_type: TypeRef<SecondFactorAuthGetReturn>;
	_original?: SecondFactorAuthGetReturn

	_format: NumberString;
	secondFactorPending: boolean;
}
export type OtpChallenge = {
	_type: TypeRef<OtpChallenge>;
	_original?: OtpChallenge

	_id: Id;

	secondFactors: IdTuple[];
}
export type BootstrapFeature = {
	_type: TypeRef<BootstrapFeature>;
	_original?: BootstrapFeature

	_id: Id;
	feature: NumberString;
}
export type Feature = {
	_type: TypeRef<Feature>;
	_original?: Feature

	_id: Id;
	feature: NumberString;
}
export type WhitelabelChild = {
	_type: TypeRef<WhitelabelChild>;
	_errors: Object;
	_original?: WhitelabelChild

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	mailAddress: string;
	createdDate: Date;
	deletedDate: null | Date;
	comment: string;
	_ownerKeyVersion: null | NumberString;

	customer: Id;
}
export type WhitelabelChildrenRef = {
	_type: TypeRef<WhitelabelChildrenRef>;
	_original?: WhitelabelChildrenRef

	_id: Id;

	items: Id;
}
export type WhitelabelParent = {
	_type: TypeRef<WhitelabelParent>;
	_original?: WhitelabelParent

	_id: Id;

	customer: Id;
	whitelabelChildInParent: IdTuple;
}
export type CreditCard = {
	_type: TypeRef<CreditCard>;
	_original?: CreditCard

	_id: Id;
	cardHolderName: string;
	number: string;
	cvv: string;
	expirationMonth: string;
	expirationYear: string;
}
export type LocationServiceGetReturn = {
	_type: TypeRef<LocationServiceGetReturn>;
	_original?: LocationServiceGetReturn

	_format: NumberString;
	country: string;
}
export type OrderProcessingAgreement = {
	_type: TypeRef<OrderProcessingAgreement>;
	_errors: Object;
	_original?: OrderProcessingAgreement

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	version: string;
	customerAddress: string;
	signatureDate: Date;
	_ownerKeyVersion: null | NumberString;

	signerUserGroupInfo: IdTuple;
	customer: Id;
}
export type SignOrderProcessingAgreementData = {
	_type: TypeRef<SignOrderProcessingAgreementData>;
	_original?: SignOrderProcessingAgreementData

	_format: NumberString;
	version: string;
	customerAddress: string;
}
export type GeneratedIdWrapper = {
	_type: TypeRef<GeneratedIdWrapper>;
	_original?: GeneratedIdWrapper

	_id: Id;
	value: Id;
}
export type SseConnectData = {
	_type: TypeRef<SseConnectData>;
	_original?: SseConnectData

	_format: NumberString;
	identifier: string;

	userIds: GeneratedIdWrapper[];
}
export type NotificationInfo = {
	_type: TypeRef<NotificationInfo>;
	_original?: NotificationInfo

	_id: Id;
	mailAddress: string;
	userId: Id;

	mailId: null | IdTupleWrapper;
}
export type RecoverCode = {
	_type: TypeRef<RecoverCode>;
	_original?: RecoverCode

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	userEncRecoverCode: Uint8Array;
	recoverCodeEncUserGroupKey: Uint8Array;
	verifier: Uint8Array;
	userKeyVersion: NumberString;
}
export type ResetFactorsDeleteData = {
	_type: TypeRef<ResetFactorsDeleteData>;
	_original?: ResetFactorsDeleteData

	_format: NumberString;
	mailAddress: string;
	authVerifier: string;
	recoverCodeVerifier: string;
}
export type UpgradePriceServiceData = {
	_type: TypeRef<UpgradePriceServiceData>;
	_original?: UpgradePriceServiceData

	_format: NumberString;
	date: null | Date;
	campaign: null | string;

	referralCode: null | Id;
}
export type PlanPrices = {
	_type: TypeRef<PlanPrices>;
	_original?: PlanPrices

	_id: Id;
	monthlyReferencePrice: NumberString;
	monthlyPrice: NumberString;
	firstYearDiscount: NumberString;
	additionalUserPriceMonthly: NumberString;
	includedAliases: NumberString;
	includedStorage: NumberString;
	sharing: boolean;
	business: boolean;
	whitelabel: boolean;
	customDomains: NumberString;
	planName: string;
	businessPlan: boolean;

	planConfiguration: PlanConfiguration;
}
export type UpgradePriceServiceReturn = {
	_type: TypeRef<UpgradePriceServiceReturn>;
	_original?: UpgradePriceServiceReturn

	_format: NumberString;
	messageTextId: null | string;
	business: boolean;
	bonusMonthsForYearlyPlan: NumberString;
	firstMonthForFreeForYearlyPlan: boolean;
	hasGlobalFirstYearDiscount: boolean;

	premiumPrices: PlanPrices;
	proPrices: PlanPrices;
	teamsPrices: PlanPrices;
	premiumBusinessPrices: PlanPrices;
	teamsBusinessPrices: PlanPrices;
	freePrices: PlanPrices;
	revolutionaryPrices: PlanPrices;
	legendaryPrices: PlanPrices;
	essentialPrices: PlanPrices;
	advancedPrices: PlanPrices;
	unlimitedPrices: PlanPrices;
	plans: PlanPrices[];
}
export type RegistrationCaptchaServiceGetData = {
	_type: TypeRef<RegistrationCaptchaServiceGetData>;
	_original?: RegistrationCaptchaServiceGetData

	_format: NumberString;
	campaignToken: null | string;
	mailAddress: string;
	signupToken: null | string;
	paidSubscriptionSelected: boolean;
	businessUseSelected: boolean;
	timelockChallengeSolution: null | string;
	language: string;
	isAutomatedBrowser: boolean;

	adAttribution: null | AdAttribution;
}
export type WebsocketEntityData = {
	_type: TypeRef<WebsocketEntityData>;
	_original?: WebsocketEntityData

	_format: NumberString;
	eventBatchId: Id;
	eventBatchOwner: Id;
	applicationVersionSum: NumberString;
	applicationTypesHash: string;

	entityUpdates: EntityUpdate[];
}
export type WebsocketCounterValue = {
	_type: TypeRef<WebsocketCounterValue>;
	_original?: WebsocketCounterValue

	_id: Id;
	counterId: Id;
	count: NumberString;
}
export type WebsocketCounterData = {
	_type: TypeRef<WebsocketCounterData>;
	_original?: WebsocketCounterData

	_format: NumberString;
	mailGroup: Id;
	applicationVersionSum: NumberString;
	applicationTypesHash: string;

	counterValues: WebsocketCounterValue[];
}
export type CertificateInfo = {
	_type: TypeRef<CertificateInfo>;
	_original?: CertificateInfo

	_id: Id;
	expiryDate: null | Date;
	state: NumberString;
	type: NumberString;

	certificate: null | Id;
}
export type NotificationMailTemplate = {
	_type: TypeRef<NotificationMailTemplate>;
	_original?: NotificationMailTemplate

	_id: Id;
	language: string;
	body: string;
	subject: string;
}
export type CalendarEventRef = {
	_type: TypeRef<CalendarEventRef>;
	_original?: CalendarEventRef

	_id: Id;
	elementId: Id;
	listId: Id;
}
export type AlarmInfo = {
	_type: TypeRef<AlarmInfo>;
	_original?: AlarmInfo

	_id: Id;
	trigger: string;
	alarmIdentifier: string;

	calendarRef: CalendarEventRef;
}
export type UserAlarmInfo = {
	_type: TypeRef<UserAlarmInfo>;
	_errors: Object;
	_original?: UserAlarmInfo

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	_ownerKeyVersion: null | NumberString;

	alarmInfo: AlarmInfo;
}
export type UserAlarmInfoListType = {
	_type: TypeRef<UserAlarmInfoListType>;
	_original?: UserAlarmInfoListType

	_id: Id;

	alarms: Id;
}
export type NotificationSessionKey = {
	_type: TypeRef<NotificationSessionKey>;
	_original?: NotificationSessionKey

	_id: Id;
	pushIdentifierSessionEncSessionKey: Uint8Array;

	pushIdentifier: IdTuple;
}
export type RepeatRule = {
	_type: TypeRef<RepeatRule>;
	_original?: RepeatRule

	_id: Id;
	frequency: NumberString;
	endType: NumberString;
	endValue: null | NumberString;
	interval: NumberString;
	timeZone: string;

	excludedDates: DateWrapper[];
	advancedRules: CalendarAdvancedRepeatRule[];
}
export type AlarmNotification = {
	_type: TypeRef<AlarmNotification>;
	_original?: AlarmNotification

	_id: Id;
	operation: NumberString;
	summary: string;
	eventStart: Date;
	eventEnd: Date;

	alarmInfo: AlarmInfo;
	repeatRule: null | RepeatRule;
	notificationSessionKeys: NotificationSessionKey[];
	user: Id;
}
export type AlarmServicePost = {
	_type: TypeRef<AlarmServicePost>;
	_errors: Object;
	_original?: AlarmServicePost

	_format: NumberString;

	alarmNotifications: AlarmNotification[];
}
export type DnsRecord = {
	_type: TypeRef<DnsRecord>;
	_original?: DnsRecord

	_id: Id;
	subdomain: null | string;
	type: NumberString;
	value: string;
}
export type CustomDomainCheckGetIn = {
	_type: TypeRef<CustomDomainCheckGetIn>;
	_original?: CustomDomainCheckGetIn

	_format: NumberString;
	domain: string;

	customer: null | Id;
}
export type CustomDomainCheckGetOut = {
	_type: TypeRef<CustomDomainCheckGetOut>;
	_original?: CustomDomainCheckGetOut

	_format: NumberString;
	checkResult: NumberString;

	missingRecords: DnsRecord[];
	invalidRecords: DnsRecord[];
	requiredRecords: DnsRecord[];
}
export type CloseSessionServicePost = {
	_type: TypeRef<CloseSessionServicePost>;
	_original?: CloseSessionServicePost

	_format: NumberString;
	accessToken: string;

	sessionId: IdTuple;
}
export type ReceivedGroupInvitation = {
	_type: TypeRef<ReceivedGroupInvitation>;
	_errors: Object;
	_original?: ReceivedGroupInvitation

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	sharedGroupKey: Uint8Array;
	sharedGroupName: string;
	inviterMailAddress: string;
	inviterName: string;
	inviteeMailAddress: string;
	capability: NumberString;
	groupType: null | NumberString;
	_ownerKeyVersion: null | NumberString;
	sharedGroupKeyVersion: NumberString;

	sharedGroup: Id;
	sentInvitation: IdTuple;
}
export type UserGroupRoot = {
	_type: TypeRef<UserGroupRoot>;
	_original?: UserGroupRoot

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;

	invitations: Id;
	keyRotations: KeyRotationsRef;
	groupKeyUpdates: null | GroupKeyUpdatesRef;
}
export type PaymentErrorInfo = {
	_type: TypeRef<PaymentErrorInfo>;
	_original?: PaymentErrorInfo

	_id: Id;
	errorTime: Date;
	errorCode: string;
	thirdPartyErrorId: string;
}
export type InvoiceItem = {
	_type: TypeRef<InvoiceItem>;
	_original?: InvoiceItem

	_id: Id;
	amount: NumberString;
	type: NumberString;
	singlePrice: null | NumberString;
	totalPrice: NumberString;
	startDate: null | Date;
	endDate: null | Date;
	singleType: boolean;
}
export type Invoice = {
	_type: TypeRef<Invoice>;
	_errors: Object;
	_original?: Invoice

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	type: NumberString;
	date: Date;
	paymentMethod: NumberString;
	country: string;
	address: string;
	business: boolean;
	vatIdNumber: null | string;
	vatRate: NumberString;
	vat: NumberString;
	subTotal: NumberString;
	grandTotal: NumberString;
	adminUser: null | string;
	reason: null | string;
	_ownerKeyVersion: null | NumberString;

	items: InvoiceItem[];
	customer: Id;
	bookings: IdTuple[];
}
export type MissedNotification = {
	_type: TypeRef<MissedNotification>;
	_errors: Object;
	_original?: MissedNotification

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	lastProcessedNotificationId: null | Id;
	_ownerKeyVersion: null | NumberString;

	notificationInfos: NotificationInfo[];
	alarmNotifications: AlarmNotification[];
}
export type BrandingDomainGetReturn = {
	_type: TypeRef<BrandingDomainGetReturn>;
	_original?: BrandingDomainGetReturn

	_format: NumberString;

	certificateInfo: null | CertificateInfo;
}
export type RejectedSender = {
	_type: TypeRef<RejectedSender>;
	_original?: RejectedSender

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	senderMailAddress: string;
	senderIp: string;
	senderHostname: string;
	recipientMailAddress: string;
	reason: string;
}
export type RejectedSendersRef = {
	_type: TypeRef<RejectedSendersRef>;
	_original?: RejectedSendersRef

	_id: Id;

	items: Id;
}
export type SecondFactorAuthDeleteData = {
	_type: TypeRef<SecondFactorAuthDeleteData>;
	_original?: SecondFactorAuthDeleteData

	_format: NumberString;

	session: IdTuple;
}
export type TakeOverDeletedAddressData = {
	_type: TypeRef<TakeOverDeletedAddressData>;
	_original?: TakeOverDeletedAddressData

	_format: NumberString;
	mailAddress: string;
	authVerifier: string;
	recoverCodeVerifier: null | string;
	targetAccountMailAddress: string;
}
export type WebsocketLeaderStatus = {
	_type: TypeRef<WebsocketLeaderStatus>;
	_original?: WebsocketLeaderStatus

	_format: NumberString;
	leaderStatus: boolean;
	applicationVersionSum: null | NumberString;
	applicationTypesHash: null | string;
}
export type GiftCard = {
	_type: TypeRef<GiftCard>;
	_errors: Object;
	_original?: GiftCard

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	status: NumberString;
	value: NumberString;
	message: string;
	orderDate: Date;
	migrated: boolean;
	_ownerKeyVersion: null | NumberString;
}
export type GiftCardsRef = {
	_type: TypeRef<GiftCardsRef>;
	_original?: GiftCardsRef

	_id: Id;

	items: Id;
}
export type GiftCardOption = {
	_type: TypeRef<GiftCardOption>;
	_original?: GiftCardOption

	_id: Id;
	value: NumberString;
}
export type GiftCardGetReturn = {
	_type: TypeRef<GiftCardGetReturn>;
	_original?: GiftCardGetReturn

	_format: NumberString;
	maxPerPeriod: NumberString;
	period: NumberString;

	options: GiftCardOption[];
}
export type GiftCardCreateData = {
	_type: TypeRef<GiftCardCreateData>;
	_errors: Object;
	_original?: GiftCardCreateData

	_format: NumberString;
	message: string;
	ownerEncSessionKey: Uint8Array;
	value: NumberString;
	keyHash: Uint8Array;
	ownerKeyVersion: NumberString;
}
export type GiftCardDeleteData = {
	_type: TypeRef<GiftCardDeleteData>;
	_original?: GiftCardDeleteData

	_format: NumberString;

	giftCard: IdTuple;
}
export type GiftCardCreateReturn = {
	_type: TypeRef<GiftCardCreateReturn>;
	_original?: GiftCardCreateReturn

	_format: NumberString;

	giftCard: IdTuple;
}
export type GiftCardRedeemData = {
	_type: TypeRef<GiftCardRedeemData>;
	_original?: GiftCardRedeemData

	_format: NumberString;
	keyHash: Uint8Array;
	countryCode: string;

	giftCardInfo: Id;
}
export type GiftCardRedeemGetReturn = {
	_type: TypeRef<GiftCardRedeemGetReturn>;
	_errors: Object;
	_original?: GiftCardRedeemGetReturn

	_format: NumberString;
	message: string;
	value: NumberString;

	giftCard: IdTuple;
}
export type Braintree3ds2Request = {
	_type: TypeRef<Braintree3ds2Request>;
	_original?: Braintree3ds2Request

	_id: Id;
	clientToken: string;
	nonce: string;
	bin: string;
}
export type Braintree3ds2Response = {
	_type: TypeRef<Braintree3ds2Response>;
	_original?: Braintree3ds2Response

	_id: Id;
	clientToken: string;
	nonce: string;
}
export type PaymentDataServicePostData = {
	_type: TypeRef<PaymentDataServicePostData>;
	_original?: PaymentDataServicePostData

	_format: NumberString;

	braintree3dsResponse: Braintree3ds2Response;
}
export type PaymentDataServiceGetData = {
	_type: TypeRef<PaymentDataServiceGetData>;
	_original?: PaymentDataServiceGetData

	_format: NumberString;
	clientType: null | NumberString;
	subscriptionApp: NumberString;
}
export type TypeInfo = {
	_type: TypeRef<TypeInfo>;
	_original?: TypeInfo

	_id: Id;
	application: string;
	typeId: NumberString;
}
export type ArchiveRef = {
	_type: TypeRef<ArchiveRef>;
	_original?: ArchiveRef

	_id: Id;
	archiveId: Id;
}
export type ArchiveType = {
	_type: TypeRef<ArchiveType>;
	_original?: ArchiveType

	_id: Id;

	type: TypeInfo;
	active: ArchiveRef;
	inactive: ArchiveRef[];
}
export type Blob = {
	_type: TypeRef<Blob>;
	_original?: Blob

	_id: Id;
	archiveId: Id;
	size: NumberString;
	blobId: Id;
}
export type WebauthnResponseData = {
	_type: TypeRef<WebauthnResponseData>;
	_original?: WebauthnResponseData

	_id: Id;
	keyHandle: Uint8Array;
	clientData: Uint8Array;
	authenticatorData: Uint8Array;
	signature: Uint8Array;
}
export type BlobReferenceTokenWrapper = {
	_type: TypeRef<BlobReferenceTokenWrapper>;
	_original?: BlobReferenceTokenWrapper

	_id: Id;
	blobReferenceToken: string;
}
export type CustomerAccountTerminationRequest = {
	_type: TypeRef<CustomerAccountTerminationRequest>;
	_original?: CustomerAccountTerminationRequest

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	terminationDate: Date;
	terminationRequestDate: Date;

	customer: Id;
}
export type CustomerAccountTerminationPostIn = {
	_type: TypeRef<CustomerAccountTerminationPostIn>;
	_original?: CustomerAccountTerminationPostIn

	_format: NumberString;
	terminationDate: null | Date;

	surveyData: null | SurveyData;
}
export type CustomerAccountTerminationPostOut = {
	_type: TypeRef<CustomerAccountTerminationPostOut>;
	_original?: CustomerAccountTerminationPostOut

	_format: NumberString;

	terminationRequest: IdTuple;
}
export type MailAddressAvailability = {
	_type: TypeRef<MailAddressAvailability>;
	_original?: MailAddressAvailability

	_id: Id;
	mailAddress: string;
	available: boolean;
}
export type MultipleMailAddressAvailabilityData = {
	_type: TypeRef<MultipleMailAddressAvailabilityData>;
	_original?: MultipleMailAddressAvailabilityData

	_format: NumberString;
	signupToken: null | string;

	mailAddresses: StringWrapper[];
}
export type MultipleMailAddressAvailabilityReturn = {
	_type: TypeRef<MultipleMailAddressAvailabilityReturn>;
	_original?: MultipleMailAddressAvailabilityReturn

	_format: NumberString;

	availabilities: MailAddressAvailability[];
}
export type InstanceSessionKey = {
	_type: TypeRef<InstanceSessionKey>;
	_original?: InstanceSessionKey

	_id: Id;
	instanceList: Id;
	instanceId: Id;
	symEncSessionKey: Uint8Array;
	encryptionAuthStatus: null | Uint8Array;
	symKeyVersion: NumberString;
	keyVerificationState: null | Uint8Array;

	typeInfo: TypeInfo;
}
export type BucketKey = {
	_type: TypeRef<BucketKey>;
	_original?: BucketKey

	_id: Id;
	pubEncBucketKey: null | Uint8Array;
	groupEncBucketKey: null | Uint8Array;
	protocolVersion: NumberString;
	recipientKeyVersion: NumberString;
	senderKeyVersion: null | NumberString;

	keyGroup: null | Id;
	bucketEncSessionKeys: InstanceSessionKey[];
}
export type UpdateSessionKeysPostIn = {
	_type: TypeRef<UpdateSessionKeysPostIn>;
	_original?: UpdateSessionKeysPostIn

	_format: NumberString;

	ownerEncSessionKeys: InstanceSessionKey[];
}
export type ReferralCodeGetIn = {
	_type: TypeRef<ReferralCodeGetIn>;
	_original?: ReferralCodeGetIn

	_format: NumberString;

	referralCode: Id;
}
export type ReferralCodePostIn = {
	_type: TypeRef<ReferralCodePostIn>;
	_original?: ReferralCodePostIn

	_format: NumberString;
}
export type ReferralCodePostOut = {
	_type: TypeRef<ReferralCodePostOut>;
	_original?: ReferralCodePostOut

	_format: NumberString;

	referralCode: Id;
}
export type DateWrapper = {
	_type: TypeRef<DateWrapper>;
	_original?: DateWrapper

	_id: Id;
	date: Date;
}
export type MailAddressAliasGetIn = {
	_type: TypeRef<MailAddressAliasGetIn>;
	_original?: MailAddressAliasGetIn

	_format: NumberString;

	targetGroup: Id;
}
export type PlanConfiguration = {
	_type: TypeRef<PlanConfiguration>;
	_original?: PlanConfiguration

	_id: Id;
	nbrOfAliases: NumberString;
	storageGb: NumberString;
	sharing: boolean;
	eventInvites: boolean;
	whitelabel: boolean;
	customDomainType: NumberString;
	multiUser: boolean;
	templates: boolean;
	autoResponder: boolean;
	contactList: boolean;
	maxLabels: NumberString;
	scheduledMails: boolean;
	drive: boolean;
}
export type PlanServiceGetOut = {
	_type: TypeRef<PlanServiceGetOut>;
	_original?: PlanServiceGetOut

	_format: NumberString;

	config: PlanConfiguration;
}
export type PublicKeyPutIn = {
	_type: TypeRef<PublicKeyPutIn>;
	_original?: PublicKeyPutIn

	_format: NumberString;
	pubEccKey: Uint8Array;
	symEncPrivEccKey: Uint8Array;

	keyGroup: Id;
}
export type InvoiceDataItem = {
	_type: TypeRef<InvoiceDataItem>;
	_original?: InvoiceDataItem

	_id: Id;
	amount: NumberString;
	itemType: NumberString;
	singlePrice: null | NumberString;
	totalPrice: NumberString;
	startDate: null | Date;
	endDate: null | Date;
}
export type InvoiceDataGetOut = {
	_type: TypeRef<InvoiceDataGetOut>;
	_original?: InvoiceDataGetOut

	_format: NumberString;
	invoiceId: Id;
	invoiceType: NumberString;
	date: Date;
	paymentMethod: NumberString;
	country: string;
	address: string;
	vatIdNumber: null | string;
	vatRate: NumberString;
	vat: NumberString;
	subTotal: NumberString;
	grandTotal: NumberString;
	vatType: NumberString;

	items: InvoiceDataItem[];
}
export type InvoiceDataGetIn = {
	_type: TypeRef<InvoiceDataGetIn>;
	_original?: InvoiceDataGetIn

	_format: NumberString;
	invoiceNumber: string;
}
export type ChangeKdfPostIn = {
	_type: TypeRef<ChangeKdfPostIn>;
	_original?: ChangeKdfPostIn

	_format: NumberString;
	verifier: Uint8Array;
	salt: Uint8Array;
	pwEncUserGroupKey: Uint8Array;
	oldVerifier: Uint8Array;
	kdfVersion: NumberString;
	userGroupKeyVersion: NumberString;
}
export type GroupKey = {
	_type: TypeRef<GroupKey>;
	_original?: GroupKey

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	ownerEncGKey: Uint8Array;
	ownerKeyVersion: NumberString;
	adminGroupEncGKey: null | Uint8Array;
	adminGroupKeyVersion: null | NumberString;

	keyPair: null | KeyPair;
	pubAdminGroupEncGKey: null | PubEncKeyData;
}
export type GroupKeysRef = {
	_type: TypeRef<GroupKeysRef>;
	_original?: GroupKeysRef

	_id: Id;

	list: Id;
}
export type KeyRotation = {
	_type: TypeRef<KeyRotation>;
	_original?: KeyRotation

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	targetKeyVersion: NumberString;
	groupKeyRotationType: NumberString;

	adminPubKeyMac: null | KeyMac;
	distEncAdminGroupSymKey: null | PubEncKeyData;
	distKeyMac: null | KeyMac;
	adminDistKeyPair: null | KeyPair;
}
export type KeyRotationsRef = {
	_type: TypeRef<KeyRotationsRef>;
	_original?: KeyRotationsRef

	_id: Id;

	list: Id;
}
export type SurveyData = {
	_type: TypeRef<SurveyData>;
	_original?: SurveyData

	_id: Id;
	category: NumberString;
	reason: NumberString;
	details: null | string;
	version: NumberString;
	clientVersion: string;
	clientPlatform: NumberString;
}
export type IdTupleWrapper = {
	_type: TypeRef<IdTupleWrapper>;
	_original?: IdTupleWrapper

	_id: Id;
	listId: Id;
	listElementId: Id;
}
export type UserGroupKeyDistribution = {
	_type: TypeRef<UserGroupKeyDistribution>;
	_original?: UserGroupKeyDistribution

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	distributionEncUserGroupKey: Uint8Array;
	userGroupKeyVersion: NumberString;
}
export type GroupKeyRotationData = {
	_type: TypeRef<GroupKeyRotationData>;
	_original?: GroupKeyRotationData

	_id: Id;
	groupKeyVersion: NumberString;
	groupEncPreviousGroupKey: Uint8Array;
	adminGroupEncGroupKey: null | Uint8Array;
	adminGroupKeyVersion: null | NumberString;

	group: Id;
	keyPair: null | KeyPair;
	groupKeyUpdatesForMembers: GroupKeyUpdateData[];
	groupMembershipUpdateData: GroupMembershipUpdateData[];
}
export type GroupKeyRotationPostIn = {
	_type: TypeRef<GroupKeyRotationPostIn>;
	_original?: GroupKeyRotationPostIn

	_format: NumberString;

	groupKeyUpdates: GroupKeyRotationData[];
}
export type GroupKeyRotationInfoGetOut = {
	_type: TypeRef<GroupKeyRotationInfoGetOut>;
	_original?: GroupKeyRotationInfoGetOut

	_format: NumberString;
	userOrAdminGroupKeyRotationScheduled: boolean;

	groupKeyUpdates: IdTuple[];
}
export type RecoverCodeData = {
	_type: TypeRef<RecoverCodeData>;
	_original?: RecoverCodeData

	_id: Id;
	userKeyVersion: NumberString;
	recoveryCodeEncUserGroupKey: Uint8Array;
	userEncRecoveryCode: Uint8Array;
	recoveryCodeVerifier: Uint8Array;
}
export type UserGroupKeyRotationData = {
	_type: TypeRef<UserGroupKeyRotationData>;
	_original?: UserGroupKeyRotationData

	_id: Id;
	passphraseEncUserGroupKey: Uint8Array;
	distributionKeyEncUserGroupKey: Uint8Array;
	userGroupKeyVersion: NumberString;
	userGroupEncPreviousGroupKey: Uint8Array;
	adminGroupEncUserGroupKey: null | Uint8Array;
	adminGroupKeyVersion: NumberString;
	authVerifier: Uint8Array;
	userGroupEncAdminGroupKey: null | Uint8Array;

	keyPair: KeyPair;
	group: Id;
	recoverCodeData: null | RecoverCodeData;
	pubAdminGroupEncUserGroupKey: null | PubEncKeyData;
}
export type AdminGroupKeyRotationPostIn = {
	_type: TypeRef<AdminGroupKeyRotationPostIn>;
	_original?: AdminGroupKeyRotationPostIn

	_format: NumberString;

	adminGroupKeyData: GroupKeyRotationData;
	userGroupKeyData: UserGroupKeyRotationData;
	adminPubKeyMacList: KeyMac[];
	distribution: AdminGroupKeyDistributionElement[];
}
export type GroupKeyUpdate = {
	_type: TypeRef<GroupKeyUpdate>;
	_errors: Object;
	_original?: GroupKeyUpdate

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	_ownerKeyVersion: null | NumberString;
	groupKey: Uint8Array;
	groupKeyVersion: NumberString;

	bucketKey: BucketKey;
}
export type GroupKeyUpdatesRef = {
	_type: TypeRef<GroupKeyUpdatesRef>;
	_original?: GroupKeyUpdatesRef

	_id: Id;

	list: Id;
}
export type PubEncKeyData = {
	_type: TypeRef<PubEncKeyData>;
	_original?: PubEncKeyData

	_id: Id;
	recipientIdentifier: string;
	pubEncSymKey: Uint8Array;
	recipientKeyVersion: NumberString;
	senderKeyVersion: null | NumberString;
	protocolVersion: NumberString;
	recipientIdentifierType: NumberString;
	senderIdentifier: null | string;
	senderIdentifierType: null | NumberString;

	symKeyMac: null | KeyMac;
}
export type GroupKeyUpdateData = {
	_type: TypeRef<GroupKeyUpdateData>;
	_original?: GroupKeyUpdateData

	_id: Id;
	sessionKeyEncGroupKeyVersion: NumberString;
	sessionKeyEncGroupKey: Uint8Array;
	bucketKeyEncSessionKey: Uint8Array;

	pubEncBucketKeyData: PubEncKeyData;
}
export type GroupMembershipKeyData = {
	_type: TypeRef<GroupMembershipKeyData>;
	_original?: GroupMembershipKeyData

	_id: Id;
	groupKeyVersion: NumberString;
	symKeyVersion: NumberString;
	symEncGKey: Uint8Array;

	group: Id;
}
export type MembershipPutIn = {
	_type: TypeRef<MembershipPutIn>;
	_original?: MembershipPutIn

	_format: NumberString;

	groupKeyUpdates: GroupMembershipKeyData[];
}
export type GroupMembershipUpdateData = {
	_type: TypeRef<GroupMembershipUpdateData>;
	_original?: GroupMembershipUpdateData

	_id: Id;
	userEncGroupKey: Uint8Array;
	userKeyVersion: NumberString;

	userId: Id;
}
export type AffiliatePartnerKpiMonthSummary = {
	_type: TypeRef<AffiliatePartnerKpiMonthSummary>;
	_original?: AffiliatePartnerKpiMonthSummary

	_id: Id;
	monthTimestamp: NumberString;
	newFree: NumberString;
	newPaid: NumberString;
	totalFree: NumberString;
	totalPaid: NumberString;
	commission: NumberString;
}
export type AffiliatePartnerKpiServiceGetOut = {
	_type: TypeRef<AffiliatePartnerKpiServiceGetOut>;
	_original?: AffiliatePartnerKpiServiceGetOut

	_format: NumberString;
	promotionId: string;
	accumulatedCommission: NumberString;
	creditedCommission: NumberString;

	kpis: AffiliatePartnerKpiMonthSummary[];
}
export type UserGroupKeyRotationPostIn = {
	_type: TypeRef<UserGroupKeyRotationPostIn>;
	_original?: UserGroupKeyRotationPostIn

	_format: NumberString;

	userGroupKeyData: UserGroupKeyRotationData;
}
export type KeyMac = {
	_type: TypeRef<KeyMac>;
	_original?: KeyMac

	_id: Id;
	taggedKeyVersion: NumberString;
	tag: Uint8Array;
	taggingKeyVersion: NumberString;

	taggingGroup: Id;
}
export type AppStoreSubscriptionGetOut = {
	_type: TypeRef<AppStoreSubscriptionGetOut>;
	_original?: AppStoreSubscriptionGetOut

	_format: NumberString;
	app: NumberString;
}
export type AppStoreSubscriptionGetIn = {
	_type: TypeRef<AppStoreSubscriptionGetIn>;
	_original?: AppStoreSubscriptionGetIn

	_format: NumberString;
	subscriptionId: string;
}
export type VerifierTokenServiceOut = {
	_type: TypeRef<VerifierTokenServiceOut>;
	_original?: VerifierTokenServiceOut

	_format: NumberString;
	token: string;
}
export type VerifierTokenServiceIn = {
	_type: TypeRef<VerifierTokenServiceIn>;
	_original?: VerifierTokenServiceIn

	_format: NumberString;
	authVerifier: Uint8Array;
}
export type CalendarAdvancedRepeatRule = {
	_type: TypeRef<CalendarAdvancedRepeatRule>;
	_original?: CalendarAdvancedRepeatRule

	_id: Id;
	ruleType: NumberString;
	interval: string;
}
export type AdminGroupKeyDistributionElement = {
	_type: TypeRef<AdminGroupKeyDistributionElement>;
	_original?: AdminGroupKeyDistributionElement

	_id: Id;

	userGroupId: Id;
	distEncAdminGroupKey: PubEncKeyData;
}
export type AdminGroupKeyRotationPutIn = {
	_type: TypeRef<AdminGroupKeyRotationPutIn>;
	_original?: AdminGroupKeyRotationPutIn

	_format: NumberString;

	distKeyMac: KeyMac;
	adminDistKeyPair: KeyPair;
}
export type PubDistributionKey = {
	_type: TypeRef<PubDistributionKey>;
	_original?: PubDistributionKey

	_id: Id;
	pubEccKey: Uint8Array;
	pubKyberKey: Uint8Array;

	userGroupId: Id;
	pubKeyMac: KeyMac;
}
export type AdminGroupKeyRotationGetOut = {
	_type: TypeRef<AdminGroupKeyRotationGetOut>;
	_original?: AdminGroupKeyRotationGetOut

	_format: NumberString;

	userGroupIdsMissingDistributionKeys: Id[];
	distributionKeys: PubDistributionKey[];
}
export type SurveyDataPostIn = {
	_type: TypeRef<SurveyDataPostIn>;
	_original?: SurveyDataPostIn

	_format: NumberString;

	surveyData: SurveyData;
}
export type Patch = {
	_type: TypeRef<Patch>;
	_original?: Patch

	_id: Id;
	patchOperation: NumberString;
	attributePath: string;
	value: null | string;
}
export type IdentityKeyPair = {
	_type: TypeRef<IdentityKeyPair>;
	_original?: IdentityKeyPair

	_id: Id;
	identityKeyVersion: NumberString;
	encryptingKeyVersion: NumberString;
	publicEd25519Key: Uint8Array;
	privateEd25519Key: Uint8Array;

	publicKeyMac: KeyMac;
}
export type PublicKeySignature = {
	_type: TypeRef<PublicKeySignature>;
	_original?: PublicKeySignature

	_id: Id;
	signature: Uint8Array;
	signingKeyVersion: NumberString;
	signatureType: NumberString;
	publicKeyVersion: NumberString;
}
export type IdentityKeyGetIn = {
	_type: TypeRef<IdentityKeyGetIn>;
	_original?: IdentityKeyGetIn

	_format: NumberString;
	version: null | NumberString;
	identifierType: NumberString;
	identifier: string;
}
export type IdentityKeyGetOut = {
	_type: TypeRef<IdentityKeyGetOut>;
	_original?: IdentityKeyGetOut

	_format: NumberString;
	publicIdentityKey: Uint8Array;
	publicIdentityKeyVersion: NumberString;
}
export type IdentityKeyPostIn = {
	_type: TypeRef<IdentityKeyPostIn>;
	_original?: IdentityKeyPostIn

	_format: NumberString;

	identityKeyPair: IdentityKeyPair;
	signatures: PublicKeySignature[];
}
export type Rollout = {
	_type: TypeRef<Rollout>;
	_original?: Rollout

	_id: Id;
	rolloutType: NumberString;
}
export type RolloutGetOut = {
	_type: TypeRef<RolloutGetOut>;
	_original?: RolloutGetOut

	_format: NumberString;

	rollouts: Rollout[];
}
export type PatchList = {
	_type: TypeRef<PatchList>;
	_original?: PatchList

	_id: Id;

	patches: Patch[];
}
export type CaptchaChallenge = {
	_type: TypeRef<CaptchaChallenge>;
	_original?: CaptchaChallenge

	_id: Id;
	challenge: Uint8Array;
	description: string;
}
export type TimelockCaptchaGetIn = {
	_type: TypeRef<TimelockCaptchaGetIn>;
	_original?: TimelockCaptchaGetIn

	_format: NumberString;
	signupToken: string;
	timeToSolveCalibrationChallenge: null | NumberString;

	deviceInfo: null | ClientPerformanceInfo;
}
export type TimelockCaptchaGetOut = {
	_type: TypeRef<TimelockCaptchaGetOut>;
	_original?: TimelockCaptchaGetOut

	_format: NumberString;
	difficulty: string;
	modulus: string;
	base: string;
}
export type ClientPerformanceInfo = {
	_type: TypeRef<ClientPerformanceInfo>;
	_original?: ClientPerformanceInfo

	_id: Id;
	isAutomatedBrowser: boolean;
}
export type AbuseInfo = {
	_type: TypeRef<AbuseInfo>;
	_original?: AbuseInfo

	_id: Id;
	criterion: string;
	value: string;
}
export type PartnerManagedCustomer = {
	_type: TypeRef<PartnerManagedCustomer>;
	_errors: Object;
	_original?: PartnerManagedCustomer

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	_ownerKeyVersion: null | NumberString;

	customerInfo: IdTuple;
}
export type AdAttribution = {
	_type: TypeRef<AdAttribution>;
	_original?: AdAttribution

	_id: Id;
	attributionId: string;
	attributionType: NumberString;
}
export type OperationStatusUpdate = {
	_type: TypeRef<OperationStatusUpdate>;
	_original?: OperationStatusUpdate

	_format: NumberString;
	applicationVersionSum: NumberString;
	applicationTypesHash: string;
	operationId: Id;
	status: NumberString;
	statusCode: null | NumberString;
	reason: null | string;
}
