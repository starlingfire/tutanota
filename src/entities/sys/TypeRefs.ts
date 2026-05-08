// This is an automatically generated file, please do not edit by hand!

import { TypeRef } from "../../meta/TypeRef.js"
import { create, StrippedEntity } from "../../meta/EntityUtils.js"
import { default as typeModels } from "./TypeModels.js"
import * as types from "./types.d.js"

export const KeyPairTypeRef: TypeRef<types.KeyPair> = new TypeRef("sys", 0)

export function createKeyPair(values: StrippedEntity<types.KeyPair>): types.KeyPair {
    return Object.assign(create(typeModels[KeyPairTypeRef.typeId], KeyPairTypeRef), values)
}
export const GroupTypeRef: TypeRef<types.Group> = new TypeRef("sys", 5)

export function createGroup(values: StrippedEntity<types.Group>): types.Group {
    return Object.assign(create(typeModels[GroupTypeRef.typeId], GroupTypeRef), values)
}
export const GroupInfoTypeRef: TypeRef<types.GroupInfo> = new TypeRef("sys", 14)

export function createGroupInfo(values: StrippedEntity<types.GroupInfo>): types.GroupInfo {
    return Object.assign(create(typeModels[GroupInfoTypeRef.typeId], GroupInfoTypeRef), values)
}
export const GroupMembershipTypeRef: TypeRef<types.GroupMembership> = new TypeRef("sys", 25)

export function createGroupMembership(values: StrippedEntity<types.GroupMembership>): types.GroupMembership {
    return Object.assign(create(typeModels[GroupMembershipTypeRef.typeId], GroupMembershipTypeRef), values)
}
export const CustomerTypeRef: TypeRef<types.Customer> = new TypeRef("sys", 31)

export function createCustomer(values: StrippedEntity<types.Customer>): types.Customer {
    return Object.assign(create(typeModels[CustomerTypeRef.typeId], CustomerTypeRef), values)
}
export const AuthenticatedDeviceTypeRef: TypeRef<types.AuthenticatedDevice> = new TypeRef("sys", 43)

export function createAuthenticatedDevice(values: StrippedEntity<types.AuthenticatedDevice>): types.AuthenticatedDevice {
    return Object.assign(create(typeModels[AuthenticatedDeviceTypeRef.typeId], AuthenticatedDeviceTypeRef), values)
}
export const LoginTypeRef: TypeRef<types.Login> = new TypeRef("sys", 48)

export function createLogin(values: StrippedEntity<types.Login>): types.Login {
    return Object.assign(create(typeModels[LoginTypeRef.typeId], LoginTypeRef), values)
}
export const SecondFactorAuthenticationTypeRef: TypeRef<types.SecondFactorAuthentication> = new TypeRef("sys", 54)

export function createSecondFactorAuthentication(values: StrippedEntity<types.SecondFactorAuthentication>): types.SecondFactorAuthentication {
    return Object.assign(create(typeModels[SecondFactorAuthenticationTypeRef.typeId], SecondFactorAuthenticationTypeRef), values)
}
export const VariableExternalAuthInfoTypeRef: TypeRef<types.VariableExternalAuthInfo> = new TypeRef("sys", 66)

export function createVariableExternalAuthInfo(values: StrippedEntity<types.VariableExternalAuthInfo>): types.VariableExternalAuthInfo {
    return Object.assign(create(typeModels[VariableExternalAuthInfoTypeRef.typeId], VariableExternalAuthInfoTypeRef), values)
}
export const UserExternalAuthInfoTypeRef: TypeRef<types.UserExternalAuthInfo> = new TypeRef("sys", 77)

export function createUserExternalAuthInfo(values: StrippedEntity<types.UserExternalAuthInfo>): types.UserExternalAuthInfo {
    return Object.assign(create(typeModels[UserExternalAuthInfoTypeRef.typeId], UserExternalAuthInfoTypeRef), values)
}
export const UserTypeRef: TypeRef<types.User> = new TypeRef("sys", 84)

export function createUser(values: StrippedEntity<types.User>): types.User {
    return Object.assign(create(typeModels[UserTypeRef.typeId], UserTypeRef), values)
}
export const ExternalUserReferenceTypeRef: TypeRef<types.ExternalUserReference> = new TypeRef("sys", 103)

export function createExternalUserReference(values: StrippedEntity<types.ExternalUserReference>): types.ExternalUserReference {
    return Object.assign(create(typeModels[ExternalUserReferenceTypeRef.typeId], ExternalUserReferenceTypeRef), values)
}
export const GroupRootTypeRef: TypeRef<types.GroupRoot> = new TypeRef("sys", 110)

export function createGroupRoot(values: StrippedEntity<types.GroupRoot>): types.GroupRoot {
    return Object.assign(create(typeModels[GroupRootTypeRef.typeId], GroupRootTypeRef), values)
}
export const BucketPermissionTypeRef: TypeRef<types.BucketPermission> = new TypeRef("sys", 118)

export function createBucketPermission(values: StrippedEntity<types.BucketPermission>): types.BucketPermission {
    return Object.assign(create(typeModels[BucketPermissionTypeRef.typeId], BucketPermissionTypeRef), values)
}
export const BucketTypeRef: TypeRef<types.Bucket> = new TypeRef("sys", 129)

export function createBucket(values: StrippedEntity<types.Bucket>): types.Bucket {
    return Object.assign(create(typeModels[BucketTypeRef.typeId], BucketTypeRef), values)
}
export const PermissionTypeRef: TypeRef<types.Permission> = new TypeRef("sys", 132)

export function createPermission(values: StrippedEntity<types.Permission>): types.Permission {
    return Object.assign(create(typeModels[PermissionTypeRef.typeId], PermissionTypeRef), values)
}
export const AccountingInfoTypeRef: TypeRef<types.AccountingInfo> = new TypeRef("sys", 143)

export function createAccountingInfo(values: StrippedEntity<types.AccountingInfo>): types.AccountingInfo {
    return Object.assign(create(typeModels[AccountingInfoTypeRef.typeId], AccountingInfoTypeRef), values)
}
export const CustomerInfoTypeRef: TypeRef<types.CustomerInfo> = new TypeRef("sys", 148)

export function createCustomerInfo(values: StrippedEntity<types.CustomerInfo>): types.CustomerInfo {
    return Object.assign(create(typeModels[CustomerInfoTypeRef.typeId], CustomerInfoTypeRef), values)
}
export const SentGroupInvitationTypeRef: TypeRef<types.SentGroupInvitation> = new TypeRef("sys", 195)

export function createSentGroupInvitation(values: StrippedEntity<types.SentGroupInvitation>): types.SentGroupInvitation {
    return Object.assign(create(typeModels[SentGroupInvitationTypeRef.typeId], SentGroupInvitationTypeRef), values)
}
export const MailAddressToGroupTypeRef: TypeRef<types.MailAddressToGroup> = new TypeRef("sys", 204)

export function createMailAddressToGroup(values: StrippedEntity<types.MailAddressToGroup>): types.MailAddressToGroup {
    return Object.assign(create(typeModels[MailAddressToGroupTypeRef.typeId], MailAddressToGroupTypeRef), values)
}
export const GroupMemberTypeRef: TypeRef<types.GroupMember> = new TypeRef("sys", 216)

export function createGroupMember(values: StrippedEntity<types.GroupMember>): types.GroupMember {
    return Object.assign(create(typeModels[GroupMemberTypeRef.typeId], GroupMemberTypeRef), values)
}
export const RootInstanceTypeRef: TypeRef<types.RootInstance> = new TypeRef("sys", 231)

export function createRootInstance(values: StrippedEntity<types.RootInstance>): types.RootInstance {
    return Object.assign(create(typeModels[RootInstanceTypeRef.typeId], RootInstanceTypeRef), values)
}
export const VersionInfoTypeRef: TypeRef<types.VersionInfo> = new TypeRef("sys", 237)

export function createVersionInfo(values: StrippedEntity<types.VersionInfo>): types.VersionInfo {
    return Object.assign(create(typeModels[VersionInfoTypeRef.typeId], VersionInfoTypeRef), values)
}
export const SystemKeysReturnTypeRef: TypeRef<types.SystemKeysReturn> = new TypeRef("sys", 301)

export function createSystemKeysReturn(values: StrippedEntity<types.SystemKeysReturn>): types.SystemKeysReturn {
    return Object.assign(create(typeModels[SystemKeysReturnTypeRef.typeId], SystemKeysReturnTypeRef), values)
}
export const RegistrationServiceDataTypeRef: TypeRef<types.RegistrationServiceData> = new TypeRef("sys", 316)

export function createRegistrationServiceData(values: StrippedEntity<types.RegistrationServiceData>): types.RegistrationServiceData {
    return Object.assign(create(typeModels[RegistrationServiceDataTypeRef.typeId], RegistrationServiceDataTypeRef), values)
}
export const RegistrationReturnTypeRef: TypeRef<types.RegistrationReturn> = new TypeRef("sys", 326)

export function createRegistrationReturn(values: StrippedEntity<types.RegistrationReturn>): types.RegistrationReturn {
    return Object.assign(create(typeModels[RegistrationReturnTypeRef.typeId], RegistrationReturnTypeRef), values)
}
export const SendRegistrationCodeDataTypeRef: TypeRef<types.SendRegistrationCodeData> = new TypeRef("sys", 341)

export function createSendRegistrationCodeData(values: StrippedEntity<types.SendRegistrationCodeData>): types.SendRegistrationCodeData {
    return Object.assign(create(typeModels[SendRegistrationCodeDataTypeRef.typeId], SendRegistrationCodeDataTypeRef), values)
}
export const SendRegistrationCodeReturnTypeRef: TypeRef<types.SendRegistrationCodeReturn> = new TypeRef("sys", 347)

export function createSendRegistrationCodeReturn(values: StrippedEntity<types.SendRegistrationCodeReturn>): types.SendRegistrationCodeReturn {
    return Object.assign(create(typeModels[SendRegistrationCodeReturnTypeRef.typeId], SendRegistrationCodeReturnTypeRef), values)
}
export const VerifyRegistrationCodeDataTypeRef: TypeRef<types.VerifyRegistrationCodeData> = new TypeRef("sys", 351)

export function createVerifyRegistrationCodeData(values: StrippedEntity<types.VerifyRegistrationCodeData>): types.VerifyRegistrationCodeData {
    return Object.assign(create(typeModels[VerifyRegistrationCodeDataTypeRef.typeId], VerifyRegistrationCodeDataTypeRef), values)
}
export const UserDataDeleteTypeRef: TypeRef<types.UserDataDelete> = new TypeRef("sys", 404)

export function createUserDataDelete(values: StrippedEntity<types.UserDataDelete>): types.UserDataDelete {
    return Object.assign(create(typeModels[UserDataDeleteTypeRef.typeId], UserDataDeleteTypeRef), values)
}
export const PublicKeyGetInTypeRef: TypeRef<types.PublicKeyGetIn> = new TypeRef("sys", 409)

export function createPublicKeyGetIn(values: StrippedEntity<types.PublicKeyGetIn>): types.PublicKeyGetIn {
    return Object.assign(create(typeModels[PublicKeyGetInTypeRef.typeId], PublicKeyGetInTypeRef), values)
}
export const PublicKeyGetOutTypeRef: TypeRef<types.PublicKeyGetOut> = new TypeRef("sys", 412)

export function createPublicKeyGetOut(values: StrippedEntity<types.PublicKeyGetOut>): types.PublicKeyGetOut {
    return Object.assign(create(typeModels[PublicKeyGetOutTypeRef.typeId], PublicKeyGetOutTypeRef), values)
}
export const SaltDataTypeRef: TypeRef<types.SaltData> = new TypeRef("sys", 417)

export function createSaltData(values: StrippedEntity<types.SaltData>): types.SaltData {
    return Object.assign(create(typeModels[SaltDataTypeRef.typeId], SaltDataTypeRef), values)
}
export const SaltReturnTypeRef: TypeRef<types.SaltReturn> = new TypeRef("sys", 420)

export function createSaltReturn(values: StrippedEntity<types.SaltReturn>): types.SaltReturn {
    return Object.assign(create(typeModels[SaltReturnTypeRef.typeId], SaltReturnTypeRef), values)
}
export const AutoLoginDataGetTypeRef: TypeRef<types.AutoLoginDataGet> = new TypeRef("sys", 431)

export function createAutoLoginDataGet(values: StrippedEntity<types.AutoLoginDataGet>): types.AutoLoginDataGet {
    return Object.assign(create(typeModels[AutoLoginDataGetTypeRef.typeId], AutoLoginDataGetTypeRef), values)
}
export const AutoLoginDataDeleteTypeRef: TypeRef<types.AutoLoginDataDelete> = new TypeRef("sys", 435)

export function createAutoLoginDataDelete(values: StrippedEntity<types.AutoLoginDataDelete>): types.AutoLoginDataDelete {
    return Object.assign(create(typeModels[AutoLoginDataDeleteTypeRef.typeId], AutoLoginDataDeleteTypeRef), values)
}
export const AutoLoginDataReturnTypeRef: TypeRef<types.AutoLoginDataReturn> = new TypeRef("sys", 438)

export function createAutoLoginDataReturn(values: StrippedEntity<types.AutoLoginDataReturn>): types.AutoLoginDataReturn {
    return Object.assign(create(typeModels[AutoLoginDataReturnTypeRef.typeId], AutoLoginDataReturnTypeRef), values)
}
export const AutoLoginPostReturnTypeRef: TypeRef<types.AutoLoginPostReturn> = new TypeRef("sys", 441)

export function createAutoLoginPostReturn(values: StrippedEntity<types.AutoLoginPostReturn>): types.AutoLoginPostReturn {
    return Object.assign(create(typeModels[AutoLoginPostReturnTypeRef.typeId], AutoLoginPostReturnTypeRef), values)
}
export const UpdatePermissionKeyDataTypeRef: TypeRef<types.UpdatePermissionKeyData> = new TypeRef("sys", 445)

export function createUpdatePermissionKeyData(values: StrippedEntity<types.UpdatePermissionKeyData>): types.UpdatePermissionKeyData {
    return Object.assign(create(typeModels[UpdatePermissionKeyDataTypeRef.typeId], UpdatePermissionKeyDataTypeRef), values)
}
export const EntityUpdateTypeRef: TypeRef<types.EntityUpdate> = new TypeRef("sys", 462)

export function createEntityUpdate(values: StrippedEntity<types.EntityUpdate>): types.EntityUpdate {
    return Object.assign(create(typeModels[EntityUpdateTypeRef.typeId], EntityUpdateTypeRef), values)
}
export const VersionTypeRef: TypeRef<types.Version> = new TypeRef("sys", 480)

export function createVersion(values: StrippedEntity<types.Version>): types.Version {
    return Object.assign(create(typeModels[VersionTypeRef.typeId], VersionTypeRef), values)
}
export const VersionDataTypeRef: TypeRef<types.VersionData> = new TypeRef("sys", 487)

export function createVersionData(values: StrippedEntity<types.VersionData>): types.VersionData {
    return Object.assign(create(typeModels[VersionDataTypeRef.typeId], VersionDataTypeRef), values)
}
export const VersionReturnTypeRef: TypeRef<types.VersionReturn> = new TypeRef("sys", 493)

export function createVersionReturn(values: StrippedEntity<types.VersionReturn>): types.VersionReturn {
    return Object.assign(create(typeModels[VersionReturnTypeRef.typeId], VersionReturnTypeRef), values)
}
export const MembershipAddDataTypeRef: TypeRef<types.MembershipAddData> = new TypeRef("sys", 505)

export function createMembershipAddData(values: StrippedEntity<types.MembershipAddData>): types.MembershipAddData {
    return Object.assign(create(typeModels[MembershipAddDataTypeRef.typeId], MembershipAddDataTypeRef), values)
}
export const ChangePasswordPostInTypeRef: TypeRef<types.ChangePasswordPostIn> = new TypeRef("sys", 534)

export function createChangePasswordPostIn(values: StrippedEntity<types.ChangePasswordPostIn>): types.ChangePasswordPostIn {
    return Object.assign(create(typeModels[ChangePasswordPostInTypeRef.typeId], ChangePasswordPostInTypeRef), values)
}
export const SecondFactorAuthDataTypeRef: TypeRef<types.SecondFactorAuthData> = new TypeRef("sys", 541)

export function createSecondFactorAuthData(values: StrippedEntity<types.SecondFactorAuthData>): types.SecondFactorAuthData {
    return Object.assign(create(typeModels[SecondFactorAuthDataTypeRef.typeId], SecondFactorAuthDataTypeRef), values)
}
export const SecondFactorAuthAllowedReturnTypeRef: TypeRef<types.SecondFactorAuthAllowedReturn> = new TypeRef("sys", 546)

export function createSecondFactorAuthAllowedReturn(values: StrippedEntity<types.SecondFactorAuthAllowedReturn>): types.SecondFactorAuthAllowedReturn {
    return Object.assign(create(typeModels[SecondFactorAuthAllowedReturnTypeRef.typeId], SecondFactorAuthAllowedReturnTypeRef), values)
}
export const ResetPasswordPostInTypeRef: TypeRef<types.ResetPasswordPostIn> = new TypeRef("sys", 584)

export function createResetPasswordPostIn(values: StrippedEntity<types.ResetPasswordPostIn>): types.ResetPasswordPostIn {
    return Object.assign(create(typeModels[ResetPasswordPostInTypeRef.typeId], ResetPasswordPostInTypeRef), values)
}
export const DomainMailAddressAvailabilityDataTypeRef: TypeRef<types.DomainMailAddressAvailabilityData> = new TypeRef("sys", 599)

export function createDomainMailAddressAvailabilityData(values: StrippedEntity<types.DomainMailAddressAvailabilityData>): types.DomainMailAddressAvailabilityData {
    return Object.assign(create(typeModels[DomainMailAddressAvailabilityDataTypeRef.typeId], DomainMailAddressAvailabilityDataTypeRef), values)
}
export const DomainMailAddressAvailabilityReturnTypeRef: TypeRef<types.DomainMailAddressAvailabilityReturn> = new TypeRef("sys", 602)

export function createDomainMailAddressAvailabilityReturn(values: StrippedEntity<types.DomainMailAddressAvailabilityReturn>): types.DomainMailAddressAvailabilityReturn {
    return Object.assign(create(typeModels[DomainMailAddressAvailabilityReturnTypeRef.typeId], DomainMailAddressAvailabilityReturnTypeRef), values)
}
export const PushIdentifierTypeRef: TypeRef<types.PushIdentifier> = new TypeRef("sys", 625)

export function createPushIdentifier(values: StrippedEntity<types.PushIdentifier>): types.PushIdentifier {
    return Object.assign(create(typeModels[PushIdentifierTypeRef.typeId], PushIdentifierTypeRef), values)
}
export const PushIdentifierListTypeRef: TypeRef<types.PushIdentifierList> = new TypeRef("sys", 635)

export function createPushIdentifierList(values: StrippedEntity<types.PushIdentifierList>): types.PushIdentifierList {
    return Object.assign(create(typeModels[PushIdentifierListTypeRef.typeId], PushIdentifierListTypeRef), values)
}
export const DeleteCustomerDataTypeRef: TypeRef<types.DeleteCustomerData> = new TypeRef("sys", 641)

export function createDeleteCustomerData(values: StrippedEntity<types.DeleteCustomerData>): types.DeleteCustomerData {
    return Object.assign(create(typeModels[DeleteCustomerDataTypeRef.typeId], DeleteCustomerDataTypeRef), values)
}
export const CustomerPropertiesTypeRef: TypeRef<types.CustomerProperties> = new TypeRef("sys", 656)

export function createCustomerProperties(values: StrippedEntity<types.CustomerProperties>): types.CustomerProperties {
    return Object.assign(create(typeModels[CustomerPropertiesTypeRef.typeId], CustomerPropertiesTypeRef), values)
}
export const ExternalPropertiesReturnTypeRef: TypeRef<types.ExternalPropertiesReturn> = new TypeRef("sys", 663)

export function createExternalPropertiesReturn(values: StrippedEntity<types.ExternalPropertiesReturn>): types.ExternalPropertiesReturn {
    return Object.assign(create(typeModels[ExternalPropertiesReturnTypeRef.typeId], ExternalPropertiesReturnTypeRef), values)
}
export const RegistrationCaptchaServiceDataTypeRef: TypeRef<types.RegistrationCaptchaServiceData> = new TypeRef("sys", 674)

export function createRegistrationCaptchaServiceData(values: StrippedEntity<types.RegistrationCaptchaServiceData>): types.RegistrationCaptchaServiceData {
    return Object.assign(create(typeModels[RegistrationCaptchaServiceDataTypeRef.typeId], RegistrationCaptchaServiceDataTypeRef), values)
}
export const RegistrationCaptchaServiceReturnTypeRef: TypeRef<types.RegistrationCaptchaServiceReturn> = new TypeRef("sys", 678)

export function createRegistrationCaptchaServiceReturn(values: StrippedEntity<types.RegistrationCaptchaServiceReturn>): types.RegistrationCaptchaServiceReturn {
    return Object.assign(create(typeModels[RegistrationCaptchaServiceReturnTypeRef.typeId], RegistrationCaptchaServiceReturnTypeRef), values)
}
export const MailAddressAliasTypeRef: TypeRef<types.MailAddressAlias> = new TypeRef("sys", 684)

export function createMailAddressAlias(values: StrippedEntity<types.MailAddressAlias>): types.MailAddressAlias {
    return Object.assign(create(typeModels[MailAddressAliasTypeRef.typeId], MailAddressAliasTypeRef), values)
}
export const MailAddressAliasServiceDataTypeRef: TypeRef<types.MailAddressAliasServiceData> = new TypeRef("sys", 688)

export function createMailAddressAliasServiceData(values: StrippedEntity<types.MailAddressAliasServiceData>): types.MailAddressAliasServiceData {
    return Object.assign(create(typeModels[MailAddressAliasServiceDataTypeRef.typeId], MailAddressAliasServiceDataTypeRef), values)
}
export const MailAddressAliasServiceReturnTypeRef: TypeRef<types.MailAddressAliasServiceReturn> = new TypeRef("sys", 692)

export function createMailAddressAliasServiceReturn(values: StrippedEntity<types.MailAddressAliasServiceReturn>): types.MailAddressAliasServiceReturn {
    return Object.assign(create(typeModels[MailAddressAliasServiceReturnTypeRef.typeId], MailAddressAliasServiceReturnTypeRef), values)
}
export const DomainInfoTypeRef: TypeRef<types.DomainInfo> = new TypeRef("sys", 696)

export function createDomainInfo(values: StrippedEntity<types.DomainInfo>): types.DomainInfo {
    return Object.assign(create(typeModels[DomainInfoTypeRef.typeId], DomainInfoTypeRef), values)
}
export const BookingItemTypeRef: TypeRef<types.BookingItem> = new TypeRef("sys", 700)

export function createBookingItem(values: StrippedEntity<types.BookingItem>): types.BookingItem {
    return Object.assign(create(typeModels[BookingItemTypeRef.typeId], BookingItemTypeRef), values)
}
export const BookingTypeRef: TypeRef<types.Booking> = new TypeRef("sys", 709)

export function createBooking(values: StrippedEntity<types.Booking>): types.Booking {
    return Object.assign(create(typeModels[BookingTypeRef.typeId], BookingTypeRef), values)
}
export const BookingsRefTypeRef: TypeRef<types.BookingsRef> = new TypeRef("sys", 722)

export function createBookingsRef(values: StrippedEntity<types.BookingsRef>): types.BookingsRef {
    return Object.assign(create(typeModels[BookingsRefTypeRef.typeId], BookingsRefTypeRef), values)
}
export const StringWrapperTypeRef: TypeRef<types.StringWrapper> = new TypeRef("sys", 728)

export function createStringWrapper(values: StrippedEntity<types.StringWrapper>): types.StringWrapper {
    return Object.assign(create(typeModels[StringWrapperTypeRef.typeId], StringWrapperTypeRef), values)
}
export const CustomDomainReturnTypeRef: TypeRef<types.CustomDomainReturn> = new TypeRef("sys", 731)

export function createCustomDomainReturn(values: StrippedEntity<types.CustomDomainReturn>): types.CustomDomainReturn {
    return Object.assign(create(typeModels[CustomDomainReturnTypeRef.typeId], CustomDomainReturnTypeRef), values)
}
export const CustomDomainDataTypeRef: TypeRef<types.CustomDomainData> = new TypeRef("sys", 735)

export function createCustomDomainData(values: StrippedEntity<types.CustomDomainData>): types.CustomDomainData {
    return Object.assign(create(typeModels[CustomDomainDataTypeRef.typeId], CustomDomainDataTypeRef), values)
}
export const InvoiceInfoTypeRef: TypeRef<types.InvoiceInfo> = new TypeRef("sys", 752)

export function createInvoiceInfo(values: StrippedEntity<types.InvoiceInfo>): types.InvoiceInfo {
    return Object.assign(create(typeModels[InvoiceInfoTypeRef.typeId], InvoiceInfoTypeRef), values)
}
export const SwitchAccountTypePostInTypeRef: TypeRef<types.SwitchAccountTypePostIn> = new TypeRef("sys", 772)

export function createSwitchAccountTypePostIn(values: StrippedEntity<types.SwitchAccountTypePostIn>): types.SwitchAccountTypePostIn {
    return Object.assign(create(typeModels[SwitchAccountTypePostInTypeRef.typeId], SwitchAccountTypePostInTypeRef), values)
}
export const MailAddressAliasServiceDataDeleteTypeRef: TypeRef<types.MailAddressAliasServiceDataDelete> = new TypeRef("sys", 785)

export function createMailAddressAliasServiceDataDelete(values: StrippedEntity<types.MailAddressAliasServiceDataDelete>): types.MailAddressAliasServiceDataDelete {
    return Object.assign(create(typeModels[MailAddressAliasServiceDataDeleteTypeRef.typeId], MailAddressAliasServiceDataDeleteTypeRef), values)
}
export const PaymentDataServiceGetReturnTypeRef: TypeRef<types.PaymentDataServiceGetReturn> = new TypeRef("sys", 790)

export function createPaymentDataServiceGetReturn(values: StrippedEntity<types.PaymentDataServiceGetReturn>): types.PaymentDataServiceGetReturn {
    return Object.assign(create(typeModels[PaymentDataServiceGetReturnTypeRef.typeId], PaymentDataServiceGetReturnTypeRef), values)
}
export const PaymentDataServicePutDataTypeRef: TypeRef<types.PaymentDataServicePutData> = new TypeRef("sys", 793)

export function createPaymentDataServicePutData(values: StrippedEntity<types.PaymentDataServicePutData>): types.PaymentDataServicePutData {
    return Object.assign(create(typeModels[PaymentDataServicePutDataTypeRef.typeId], PaymentDataServicePutDataTypeRef), values)
}
export const PaymentDataServicePutReturnTypeRef: TypeRef<types.PaymentDataServicePutReturn> = new TypeRef("sys", 805)

export function createPaymentDataServicePutReturn(values: StrippedEntity<types.PaymentDataServicePutReturn>): types.PaymentDataServicePutReturn {
    return Object.assign(create(typeModels[PaymentDataServicePutReturnTypeRef.typeId], PaymentDataServicePutReturnTypeRef), values)
}
export const PriceRequestDataTypeRef: TypeRef<types.PriceRequestData> = new TypeRef("sys", 836)

export function createPriceRequestData(values: StrippedEntity<types.PriceRequestData>): types.PriceRequestData {
    return Object.assign(create(typeModels[PriceRequestDataTypeRef.typeId], PriceRequestDataTypeRef), values)
}
export const PriceServiceDataTypeRef: TypeRef<types.PriceServiceData> = new TypeRef("sys", 843)

export function createPriceServiceData(values: StrippedEntity<types.PriceServiceData>): types.PriceServiceData {
    return Object.assign(create(typeModels[PriceServiceDataTypeRef.typeId], PriceServiceDataTypeRef), values)
}
export const PriceItemDataTypeRef: TypeRef<types.PriceItemData> = new TypeRef("sys", 847)

export function createPriceItemData(values: StrippedEntity<types.PriceItemData>): types.PriceItemData {
    return Object.assign(create(typeModels[PriceItemDataTypeRef.typeId], PriceItemDataTypeRef), values)
}
export const PriceDataTypeRef: TypeRef<types.PriceData> = new TypeRef("sys", 853)

export function createPriceData(values: StrippedEntity<types.PriceData>): types.PriceData {
    return Object.assign(create(typeModels[PriceDataTypeRef.typeId], PriceDataTypeRef), values)
}
export const PriceServiceReturnTypeRef: TypeRef<types.PriceServiceReturn> = new TypeRef("sys", 859)

export function createPriceServiceReturn(values: StrippedEntity<types.PriceServiceReturn>): types.PriceServiceReturn {
    return Object.assign(create(typeModels[PriceServiceReturnTypeRef.typeId], PriceServiceReturnTypeRef), values)
}
export const MembershipRemoveDataTypeRef: TypeRef<types.MembershipRemoveData> = new TypeRef("sys", 867)

export function createMembershipRemoveData(values: StrippedEntity<types.MembershipRemoveData>): types.MembershipRemoveData {
    return Object.assign(create(typeModels[MembershipRemoveDataTypeRef.typeId], MembershipRemoveDataTypeRef), values)
}
export const FileTypeRef: TypeRef<types.File> = new TypeRef("sys", 917)

export function createFile(values: StrippedEntity<types.File>): types.File {
    return Object.assign(create(typeModels[FileTypeRef.typeId], FileTypeRef), values)
}
export const EmailSenderListElementTypeRef: TypeRef<types.EmailSenderListElement> = new TypeRef("sys", 949)

export function createEmailSenderListElement(values: StrippedEntity<types.EmailSenderListElement>): types.EmailSenderListElement {
    return Object.assign(create(typeModels[EmailSenderListElementTypeRef.typeId], EmailSenderListElementTypeRef), values)
}
export const CustomerServerPropertiesTypeRef: TypeRef<types.CustomerServerProperties> = new TypeRef("sys", 954)

export function createCustomerServerProperties(values: StrippedEntity<types.CustomerServerProperties>): types.CustomerServerProperties {
    return Object.assign(create(typeModels[CustomerServerPropertiesTypeRef.typeId], CustomerServerPropertiesTypeRef), values)
}
export const CreateCustomerServerPropertiesDataTypeRef: TypeRef<types.CreateCustomerServerPropertiesData> = new TypeRef("sys", 961)

export function createCreateCustomerServerPropertiesData(values: StrippedEntity<types.CreateCustomerServerPropertiesData>): types.CreateCustomerServerPropertiesData {
    return Object.assign(create(typeModels[CreateCustomerServerPropertiesDataTypeRef.typeId], CreateCustomerServerPropertiesDataTypeRef), values)
}
export const CreateCustomerServerPropertiesReturnTypeRef: TypeRef<types.CreateCustomerServerPropertiesReturn> = new TypeRef("sys", 964)

export function createCreateCustomerServerPropertiesReturn(values: StrippedEntity<types.CreateCustomerServerPropertiesReturn>): types.CreateCustomerServerPropertiesReturn {
    return Object.assign(create(typeModels[CreateCustomerServerPropertiesReturnTypeRef.typeId], CreateCustomerServerPropertiesReturnTypeRef), values)
}
export const UserAreaGroupsTypeRef: TypeRef<types.UserAreaGroups> = new TypeRef("sys", 988)

export function createUserAreaGroups(values: StrippedEntity<types.UserAreaGroups>): types.UserAreaGroups {
    return Object.assign(create(typeModels[UserAreaGroupsTypeRef.typeId], UserAreaGroupsTypeRef), values)
}
export const DebitServicePutDataTypeRef: TypeRef<types.DebitServicePutData> = new TypeRef("sys", 1041)

export function createDebitServicePutData(values: StrippedEntity<types.DebitServicePutData>): types.DebitServicePutData {
    return Object.assign(create(typeModels[DebitServicePutDataTypeRef.typeId], DebitServicePutDataTypeRef), values)
}
export const EntityEventBatchTypeRef: TypeRef<types.EntityEventBatch> = new TypeRef("sys", 1079)

export function createEntityEventBatch(values: StrippedEntity<types.EntityEventBatch>): types.EntityEventBatch {
    return Object.assign(create(typeModels[EntityEventBatchTypeRef.typeId], EntityEventBatchTypeRef), values)
}
export const AuditLogEntryTypeRef: TypeRef<types.AuditLogEntry> = new TypeRef("sys", 1101)

export function createAuditLogEntry(values: StrippedEntity<types.AuditLogEntry>): types.AuditLogEntry {
    return Object.assign(create(typeModels[AuditLogEntryTypeRef.typeId], AuditLogEntryTypeRef), values)
}
export const AuditLogRefTypeRef: TypeRef<types.AuditLogRef> = new TypeRef("sys", 1114)

export function createAuditLogRef(values: StrippedEntity<types.AuditLogRef>): types.AuditLogRef {
    return Object.assign(create(typeModels[AuditLogRefTypeRef.typeId], AuditLogRefTypeRef), values)
}
export const WhitelabelConfigTypeRef: TypeRef<types.WhitelabelConfig> = new TypeRef("sys", 1127)

export function createWhitelabelConfig(values: StrippedEntity<types.WhitelabelConfig>): types.WhitelabelConfig {
    return Object.assign(create(typeModels[WhitelabelConfigTypeRef.typeId], WhitelabelConfigTypeRef), values)
}
export const BrandingDomainDataTypeRef: TypeRef<types.BrandingDomainData> = new TypeRef("sys", 1149)

export function createBrandingDomainData(values: StrippedEntity<types.BrandingDomainData>): types.BrandingDomainData {
    return Object.assign(create(typeModels[BrandingDomainDataTypeRef.typeId], BrandingDomainDataTypeRef), values)
}
export const BrandingDomainDeleteDataTypeRef: TypeRef<types.BrandingDomainDeleteData> = new TypeRef("sys", 1155)

export function createBrandingDomainDeleteData(values: StrippedEntity<types.BrandingDomainDeleteData>): types.BrandingDomainDeleteData {
    return Object.assign(create(typeModels[BrandingDomainDeleteDataTypeRef.typeId], BrandingDomainDeleteDataTypeRef), values)
}
export const U2fRegisteredDeviceTypeRef: TypeRef<types.U2fRegisteredDevice> = new TypeRef("sys", 1162)

export function createU2fRegisteredDevice(values: StrippedEntity<types.U2fRegisteredDevice>): types.U2fRegisteredDevice {
    return Object.assign(create(typeModels[U2fRegisteredDeviceTypeRef.typeId], U2fRegisteredDeviceTypeRef), values)
}
export const SecondFactorTypeRef: TypeRef<types.SecondFactor> = new TypeRef("sys", 1169)

export function createSecondFactor(values: StrippedEntity<types.SecondFactor>): types.SecondFactor {
    return Object.assign(create(typeModels[SecondFactorTypeRef.typeId], SecondFactorTypeRef), values)
}
export const U2fKeyTypeRef: TypeRef<types.U2fKey> = new TypeRef("sys", 1178)

export function createU2fKey(values: StrippedEntity<types.U2fKey>): types.U2fKey {
    return Object.assign(create(typeModels[U2fKeyTypeRef.typeId], U2fKeyTypeRef), values)
}
export const U2fChallengeTypeRef: TypeRef<types.U2fChallenge> = new TypeRef("sys", 1183)

export function createU2fChallenge(values: StrippedEntity<types.U2fChallenge>): types.U2fChallenge {
    return Object.assign(create(typeModels[U2fChallengeTypeRef.typeId], U2fChallengeTypeRef), values)
}
export const ChallengeTypeRef: TypeRef<types.Challenge> = new TypeRef("sys", 1187)

export function createChallenge(values: StrippedEntity<types.Challenge>): types.Challenge {
    return Object.assign(create(typeModels[ChallengeTypeRef.typeId], ChallengeTypeRef), values)
}
export const SessionTypeRef: TypeRef<types.Session> = new TypeRef("sys", 1191)

export function createSession(values: StrippedEntity<types.Session>): types.Session {
    return Object.assign(create(typeModels[SessionTypeRef.typeId], SessionTypeRef), values)
}
export const UserAuthenticationTypeRef: TypeRef<types.UserAuthentication> = new TypeRef("sys", 1206)

export function createUserAuthentication(values: StrippedEntity<types.UserAuthentication>): types.UserAuthentication {
    return Object.assign(create(typeModels[UserAuthenticationTypeRef.typeId], UserAuthenticationTypeRef), values)
}
export const CreateSessionDataTypeRef: TypeRef<types.CreateSessionData> = new TypeRef("sys", 1211)

export function createCreateSessionData(values: StrippedEntity<types.CreateSessionData>): types.CreateSessionData {
    return Object.assign(create(typeModels[CreateSessionDataTypeRef.typeId], CreateSessionDataTypeRef), values)
}
export const CreateSessionReturnTypeRef: TypeRef<types.CreateSessionReturn> = new TypeRef("sys", 1219)

export function createCreateSessionReturn(values: StrippedEntity<types.CreateSessionReturn>): types.CreateSessionReturn {
    return Object.assign(create(typeModels[CreateSessionReturnTypeRef.typeId], CreateSessionReturnTypeRef), values)
}
export const U2fResponseDataTypeRef: TypeRef<types.U2fResponseData> = new TypeRef("sys", 1225)

export function createU2fResponseData(values: StrippedEntity<types.U2fResponseData>): types.U2fResponseData {
    return Object.assign(create(typeModels[U2fResponseDataTypeRef.typeId], U2fResponseDataTypeRef), values)
}
export const SecondFactorAuthGetDataTypeRef: TypeRef<types.SecondFactorAuthGetData> = new TypeRef("sys", 1233)

export function createSecondFactorAuthGetData(values: StrippedEntity<types.SecondFactorAuthGetData>): types.SecondFactorAuthGetData {
    return Object.assign(create(typeModels[SecondFactorAuthGetDataTypeRef.typeId], SecondFactorAuthGetDataTypeRef), values)
}
export const SecondFactorAuthGetReturnTypeRef: TypeRef<types.SecondFactorAuthGetReturn> = new TypeRef("sys", 1236)

export function createSecondFactorAuthGetReturn(values: StrippedEntity<types.SecondFactorAuthGetReturn>): types.SecondFactorAuthGetReturn {
    return Object.assign(create(typeModels[SecondFactorAuthGetReturnTypeRef.typeId], SecondFactorAuthGetReturnTypeRef), values)
}
export const OtpChallengeTypeRef: TypeRef<types.OtpChallenge> = new TypeRef("sys", 1244)

export function createOtpChallenge(values: StrippedEntity<types.OtpChallenge>): types.OtpChallenge {
    return Object.assign(create(typeModels[OtpChallengeTypeRef.typeId], OtpChallengeTypeRef), values)
}
export const BootstrapFeatureTypeRef: TypeRef<types.BootstrapFeature> = new TypeRef("sys", 1249)

export function createBootstrapFeature(values: StrippedEntity<types.BootstrapFeature>): types.BootstrapFeature {
    return Object.assign(create(typeModels[BootstrapFeatureTypeRef.typeId], BootstrapFeatureTypeRef), values)
}
export const FeatureTypeRef: TypeRef<types.Feature> = new TypeRef("sys", 1253)

export function createFeature(values: StrippedEntity<types.Feature>): types.Feature {
    return Object.assign(create(typeModels[FeatureTypeRef.typeId], FeatureTypeRef), values)
}
export const WhitelabelChildTypeRef: TypeRef<types.WhitelabelChild> = new TypeRef("sys", 1257)

export function createWhitelabelChild(values: StrippedEntity<types.WhitelabelChild>): types.WhitelabelChild {
    return Object.assign(create(typeModels[WhitelabelChildTypeRef.typeId], WhitelabelChildTypeRef), values)
}
export const WhitelabelChildrenRefTypeRef: TypeRef<types.WhitelabelChildrenRef> = new TypeRef("sys", 1269)

export function createWhitelabelChildrenRef(values: StrippedEntity<types.WhitelabelChildrenRef>): types.WhitelabelChildrenRef {
    return Object.assign(create(typeModels[WhitelabelChildrenRefTypeRef.typeId], WhitelabelChildrenRefTypeRef), values)
}
export const WhitelabelParentTypeRef: TypeRef<types.WhitelabelParent> = new TypeRef("sys", 1272)

export function createWhitelabelParent(values: StrippedEntity<types.WhitelabelParent>): types.WhitelabelParent {
    return Object.assign(create(typeModels[WhitelabelParentTypeRef.typeId], WhitelabelParentTypeRef), values)
}
export const CreditCardTypeRef: TypeRef<types.CreditCard> = new TypeRef("sys", 1313)

export function createCreditCard(values: StrippedEntity<types.CreditCard>): types.CreditCard {
    return Object.assign(create(typeModels[CreditCardTypeRef.typeId], CreditCardTypeRef), values)
}
export const LocationServiceGetReturnTypeRef: TypeRef<types.LocationServiceGetReturn> = new TypeRef("sys", 1321)

export function createLocationServiceGetReturn(values: StrippedEntity<types.LocationServiceGetReturn>): types.LocationServiceGetReturn {
    return Object.assign(create(typeModels[LocationServiceGetReturnTypeRef.typeId], LocationServiceGetReturnTypeRef), values)
}
export const OrderProcessingAgreementTypeRef: TypeRef<types.OrderProcessingAgreement> = new TypeRef("sys", 1326)

export function createOrderProcessingAgreement(values: StrippedEntity<types.OrderProcessingAgreement>): types.OrderProcessingAgreement {
    return Object.assign(create(typeModels[OrderProcessingAgreementTypeRef.typeId], OrderProcessingAgreementTypeRef), values)
}
export const SignOrderProcessingAgreementDataTypeRef: TypeRef<types.SignOrderProcessingAgreementData> = new TypeRef("sys", 1342)

export function createSignOrderProcessingAgreementData(values: StrippedEntity<types.SignOrderProcessingAgreementData>): types.SignOrderProcessingAgreementData {
    return Object.assign(create(typeModels[SignOrderProcessingAgreementDataTypeRef.typeId], SignOrderProcessingAgreementDataTypeRef), values)
}
export const GeneratedIdWrapperTypeRef: TypeRef<types.GeneratedIdWrapper> = new TypeRef("sys", 1349)

export function createGeneratedIdWrapper(values: StrippedEntity<types.GeneratedIdWrapper>): types.GeneratedIdWrapper {
    return Object.assign(create(typeModels[GeneratedIdWrapperTypeRef.typeId], GeneratedIdWrapperTypeRef), values)
}
export const SseConnectDataTypeRef: TypeRef<types.SseConnectData> = new TypeRef("sys", 1352)

export function createSseConnectData(values: StrippedEntity<types.SseConnectData>): types.SseConnectData {
    return Object.assign(create(typeModels[SseConnectDataTypeRef.typeId], SseConnectDataTypeRef), values)
}
export const NotificationInfoTypeRef: TypeRef<types.NotificationInfo> = new TypeRef("sys", 1364)

export function createNotificationInfo(values: StrippedEntity<types.NotificationInfo>): types.NotificationInfo {
    return Object.assign(create(typeModels[NotificationInfoTypeRef.typeId], NotificationInfoTypeRef), values)
}
export const RecoverCodeTypeRef: TypeRef<types.RecoverCode> = new TypeRef("sys", 1407)

export function createRecoverCode(values: StrippedEntity<types.RecoverCode>): types.RecoverCode {
    return Object.assign(create(typeModels[RecoverCodeTypeRef.typeId], RecoverCodeTypeRef), values)
}
export const ResetFactorsDeleteDataTypeRef: TypeRef<types.ResetFactorsDeleteData> = new TypeRef("sys", 1419)

export function createResetFactorsDeleteData(values: StrippedEntity<types.ResetFactorsDeleteData>): types.ResetFactorsDeleteData {
    return Object.assign(create(typeModels[ResetFactorsDeleteDataTypeRef.typeId], ResetFactorsDeleteDataTypeRef), values)
}
export const UpgradePriceServiceDataTypeRef: TypeRef<types.UpgradePriceServiceData> = new TypeRef("sys", 1456)

export function createUpgradePriceServiceData(values: StrippedEntity<types.UpgradePriceServiceData>): types.UpgradePriceServiceData {
    return Object.assign(create(typeModels[UpgradePriceServiceDataTypeRef.typeId], UpgradePriceServiceDataTypeRef), values)
}
export const PlanPricesTypeRef: TypeRef<types.PlanPrices> = new TypeRef("sys", 1460)

export function createPlanPrices(values: StrippedEntity<types.PlanPrices>): types.PlanPrices {
    return Object.assign(create(typeModels[PlanPricesTypeRef.typeId], PlanPricesTypeRef), values)
}
export const UpgradePriceServiceReturnTypeRef: TypeRef<types.UpgradePriceServiceReturn> = new TypeRef("sys", 1469)

export function createUpgradePriceServiceReturn(values: StrippedEntity<types.UpgradePriceServiceReturn>): types.UpgradePriceServiceReturn {
    return Object.assign(create(typeModels[UpgradePriceServiceReturnTypeRef.typeId], UpgradePriceServiceReturnTypeRef), values)
}
export const RegistrationCaptchaServiceGetDataTypeRef: TypeRef<types.RegistrationCaptchaServiceGetData> = new TypeRef("sys", 1479)

export function createRegistrationCaptchaServiceGetData(values: StrippedEntity<types.RegistrationCaptchaServiceGetData>): types.RegistrationCaptchaServiceGetData {
    return Object.assign(create(typeModels[RegistrationCaptchaServiceGetDataTypeRef.typeId], RegistrationCaptchaServiceGetDataTypeRef), values)
}
export const WebsocketEntityDataTypeRef: TypeRef<types.WebsocketEntityData> = new TypeRef("sys", 1483)

export function createWebsocketEntityData(values: StrippedEntity<types.WebsocketEntityData>): types.WebsocketEntityData {
    return Object.assign(create(typeModels[WebsocketEntityDataTypeRef.typeId], WebsocketEntityDataTypeRef), values)
}
export const WebsocketCounterValueTypeRef: TypeRef<types.WebsocketCounterValue> = new TypeRef("sys", 1488)

export function createWebsocketCounterValue(values: StrippedEntity<types.WebsocketCounterValue>): types.WebsocketCounterValue {
    return Object.assign(create(typeModels[WebsocketCounterValueTypeRef.typeId], WebsocketCounterValueTypeRef), values)
}
export const WebsocketCounterDataTypeRef: TypeRef<types.WebsocketCounterData> = new TypeRef("sys", 1492)

export function createWebsocketCounterData(values: StrippedEntity<types.WebsocketCounterData>): types.WebsocketCounterData {
    return Object.assign(create(typeModels[WebsocketCounterDataTypeRef.typeId], WebsocketCounterDataTypeRef), values)
}
export const CertificateInfoTypeRef: TypeRef<types.CertificateInfo> = new TypeRef("sys", 1500)

export function createCertificateInfo(values: StrippedEntity<types.CertificateInfo>): types.CertificateInfo {
    return Object.assign(create(typeModels[CertificateInfoTypeRef.typeId], CertificateInfoTypeRef), values)
}
export const NotificationMailTemplateTypeRef: TypeRef<types.NotificationMailTemplate> = new TypeRef("sys", 1517)

export function createNotificationMailTemplate(values: StrippedEntity<types.NotificationMailTemplate>): types.NotificationMailTemplate {
    return Object.assign(create(typeModels[NotificationMailTemplateTypeRef.typeId], NotificationMailTemplateTypeRef), values)
}
export const CalendarEventRefTypeRef: TypeRef<types.CalendarEventRef> = new TypeRef("sys", 1532)

export function createCalendarEventRef(values: StrippedEntity<types.CalendarEventRef>): types.CalendarEventRef {
    return Object.assign(create(typeModels[CalendarEventRefTypeRef.typeId], CalendarEventRefTypeRef), values)
}
export const AlarmInfoTypeRef: TypeRef<types.AlarmInfo> = new TypeRef("sys", 1536)

export function createAlarmInfo(values: StrippedEntity<types.AlarmInfo>): types.AlarmInfo {
    return Object.assign(create(typeModels[AlarmInfoTypeRef.typeId], AlarmInfoTypeRef), values)
}
export const UserAlarmInfoTypeRef: TypeRef<types.UserAlarmInfo> = new TypeRef("sys", 1541)

export function createUserAlarmInfo(values: StrippedEntity<types.UserAlarmInfo>): types.UserAlarmInfo {
    return Object.assign(create(typeModels[UserAlarmInfoTypeRef.typeId], UserAlarmInfoTypeRef), values)
}
export const UserAlarmInfoListTypeTypeRef: TypeRef<types.UserAlarmInfoListType> = new TypeRef("sys", 1549)

export function createUserAlarmInfoListType(values: StrippedEntity<types.UserAlarmInfoListType>): types.UserAlarmInfoListType {
    return Object.assign(create(typeModels[UserAlarmInfoListTypeTypeRef.typeId], UserAlarmInfoListTypeTypeRef), values)
}
export const NotificationSessionKeyTypeRef: TypeRef<types.NotificationSessionKey> = new TypeRef("sys", 1553)

export function createNotificationSessionKey(values: StrippedEntity<types.NotificationSessionKey>): types.NotificationSessionKey {
    return Object.assign(create(typeModels[NotificationSessionKeyTypeRef.typeId], NotificationSessionKeyTypeRef), values)
}
export const RepeatRuleTypeRef: TypeRef<types.RepeatRule> = new TypeRef("sys", 1557)

export function createRepeatRule(values: StrippedEntity<types.RepeatRule>): types.RepeatRule {
    return Object.assign(create(typeModels[RepeatRuleTypeRef.typeId], RepeatRuleTypeRef), values)
}
export const AlarmNotificationTypeRef: TypeRef<types.AlarmNotification> = new TypeRef("sys", 1564)

export function createAlarmNotification(values: StrippedEntity<types.AlarmNotification>): types.AlarmNotification {
    return Object.assign(create(typeModels[AlarmNotificationTypeRef.typeId], AlarmNotificationTypeRef), values)
}
export const AlarmServicePostTypeRef: TypeRef<types.AlarmServicePost> = new TypeRef("sys", 1576)

export function createAlarmServicePost(values: StrippedEntity<types.AlarmServicePost>): types.AlarmServicePost {
    return Object.assign(create(typeModels[AlarmServicePostTypeRef.typeId], AlarmServicePostTypeRef), values)
}
export const DnsRecordTypeRef: TypeRef<types.DnsRecord> = new TypeRef("sys", 1581)

export function createDnsRecord(values: StrippedEntity<types.DnsRecord>): types.DnsRecord {
    return Object.assign(create(typeModels[DnsRecordTypeRef.typeId], DnsRecordTypeRef), values)
}
export const CustomDomainCheckGetInTypeRef: TypeRef<types.CustomDomainCheckGetIn> = new TypeRef("sys", 1586)

export function createCustomDomainCheckGetIn(values: StrippedEntity<types.CustomDomainCheckGetIn>): types.CustomDomainCheckGetIn {
    return Object.assign(create(typeModels[CustomDomainCheckGetInTypeRef.typeId], CustomDomainCheckGetInTypeRef), values)
}
export const CustomDomainCheckGetOutTypeRef: TypeRef<types.CustomDomainCheckGetOut> = new TypeRef("sys", 1589)

export function createCustomDomainCheckGetOut(values: StrippedEntity<types.CustomDomainCheckGetOut>): types.CustomDomainCheckGetOut {
    return Object.assign(create(typeModels[CustomDomainCheckGetOutTypeRef.typeId], CustomDomainCheckGetOutTypeRef), values)
}
export const CloseSessionServicePostTypeRef: TypeRef<types.CloseSessionServicePost> = new TypeRef("sys", 1595)

export function createCloseSessionServicePost(values: StrippedEntity<types.CloseSessionServicePost>): types.CloseSessionServicePost {
    return Object.assign(create(typeModels[CloseSessionServicePostTypeRef.typeId], CloseSessionServicePostTypeRef), values)
}
export const ReceivedGroupInvitationTypeRef: TypeRef<types.ReceivedGroupInvitation> = new TypeRef("sys", 1602)

export function createReceivedGroupInvitation(values: StrippedEntity<types.ReceivedGroupInvitation>): types.ReceivedGroupInvitation {
    return Object.assign(create(typeModels[ReceivedGroupInvitationTypeRef.typeId], ReceivedGroupInvitationTypeRef), values)
}
export const UserGroupRootTypeRef: TypeRef<types.UserGroupRoot> = new TypeRef("sys", 1618)

export function createUserGroupRoot(values: StrippedEntity<types.UserGroupRoot>): types.UserGroupRoot {
    return Object.assign(create(typeModels[UserGroupRootTypeRef.typeId], UserGroupRootTypeRef), values)
}
export const PaymentErrorInfoTypeRef: TypeRef<types.PaymentErrorInfo> = new TypeRef("sys", 1632)

export function createPaymentErrorInfo(values: StrippedEntity<types.PaymentErrorInfo>): types.PaymentErrorInfo {
    return Object.assign(create(typeModels[PaymentErrorInfoTypeRef.typeId], PaymentErrorInfoTypeRef), values)
}
export const InvoiceItemTypeRef: TypeRef<types.InvoiceItem> = new TypeRef("sys", 1641)

export function createInvoiceItem(values: StrippedEntity<types.InvoiceItem>): types.InvoiceItem {
    return Object.assign(create(typeModels[InvoiceItemTypeRef.typeId], InvoiceItemTypeRef), values)
}
export const InvoiceTypeRef: TypeRef<types.Invoice> = new TypeRef("sys", 1650)

export function createInvoice(values: StrippedEntity<types.Invoice>): types.Invoice {
    return Object.assign(create(typeModels[InvoiceTypeRef.typeId], InvoiceTypeRef), values)
}
export const MissedNotificationTypeRef: TypeRef<types.MissedNotification> = new TypeRef("sys", 1693)

export function createMissedNotification(values: StrippedEntity<types.MissedNotification>): types.MissedNotification {
    return Object.assign(create(typeModels[MissedNotificationTypeRef.typeId], MissedNotificationTypeRef), values)
}
export const BrandingDomainGetReturnTypeRef: TypeRef<types.BrandingDomainGetReturn> = new TypeRef("sys", 1723)

export function createBrandingDomainGetReturn(values: StrippedEntity<types.BrandingDomainGetReturn>): types.BrandingDomainGetReturn {
    return Object.assign(create(typeModels[BrandingDomainGetReturnTypeRef.typeId], BrandingDomainGetReturnTypeRef), values)
}
export const RejectedSenderTypeRef: TypeRef<types.RejectedSender> = new TypeRef("sys", 1736)

export function createRejectedSender(values: StrippedEntity<types.RejectedSender>): types.RejectedSender {
    return Object.assign(create(typeModels[RejectedSenderTypeRef.typeId], RejectedSenderTypeRef), values)
}
export const RejectedSendersRefTypeRef: TypeRef<types.RejectedSendersRef> = new TypeRef("sys", 1747)

export function createRejectedSendersRef(values: StrippedEntity<types.RejectedSendersRef>): types.RejectedSendersRef {
    return Object.assign(create(typeModels[RejectedSendersRefTypeRef.typeId], RejectedSendersRefTypeRef), values)
}
export const SecondFactorAuthDeleteDataTypeRef: TypeRef<types.SecondFactorAuthDeleteData> = new TypeRef("sys", 1755)

export function createSecondFactorAuthDeleteData(values: StrippedEntity<types.SecondFactorAuthDeleteData>): types.SecondFactorAuthDeleteData {
    return Object.assign(create(typeModels[SecondFactorAuthDeleteDataTypeRef.typeId], SecondFactorAuthDeleteDataTypeRef), values)
}
export const TakeOverDeletedAddressDataTypeRef: TypeRef<types.TakeOverDeletedAddressData> = new TypeRef("sys", 1759)

export function createTakeOverDeletedAddressData(values: StrippedEntity<types.TakeOverDeletedAddressData>): types.TakeOverDeletedAddressData {
    return Object.assign(create(typeModels[TakeOverDeletedAddressDataTypeRef.typeId], TakeOverDeletedAddressDataTypeRef), values)
}
export const WebsocketLeaderStatusTypeRef: TypeRef<types.WebsocketLeaderStatus> = new TypeRef("sys", 1766)

export function createWebsocketLeaderStatus(values: StrippedEntity<types.WebsocketLeaderStatus>): types.WebsocketLeaderStatus {
    return Object.assign(create(typeModels[WebsocketLeaderStatusTypeRef.typeId], WebsocketLeaderStatusTypeRef), values)
}
export const GiftCardTypeRef: TypeRef<types.GiftCard> = new TypeRef("sys", 1769)

export function createGiftCard(values: StrippedEntity<types.GiftCard>): types.GiftCard {
    return Object.assign(create(typeModels[GiftCardTypeRef.typeId], GiftCardTypeRef), values)
}
export const GiftCardsRefTypeRef: TypeRef<types.GiftCardsRef> = new TypeRef("sys", 1791)

export function createGiftCardsRef(values: StrippedEntity<types.GiftCardsRef>): types.GiftCardsRef {
    return Object.assign(create(typeModels[GiftCardsRefTypeRef.typeId], GiftCardsRefTypeRef), values)
}
export const GiftCardOptionTypeRef: TypeRef<types.GiftCardOption> = new TypeRef("sys", 1795)

export function createGiftCardOption(values: StrippedEntity<types.GiftCardOption>): types.GiftCardOption {
    return Object.assign(create(typeModels[GiftCardOptionTypeRef.typeId], GiftCardOptionTypeRef), values)
}
export const GiftCardGetReturnTypeRef: TypeRef<types.GiftCardGetReturn> = new TypeRef("sys", 1798)

export function createGiftCardGetReturn(values: StrippedEntity<types.GiftCardGetReturn>): types.GiftCardGetReturn {
    return Object.assign(create(typeModels[GiftCardGetReturnTypeRef.typeId], GiftCardGetReturnTypeRef), values)
}
export const GiftCardCreateDataTypeRef: TypeRef<types.GiftCardCreateData> = new TypeRef("sys", 1803)

export function createGiftCardCreateData(values: StrippedEntity<types.GiftCardCreateData>): types.GiftCardCreateData {
    return Object.assign(create(typeModels[GiftCardCreateDataTypeRef.typeId], GiftCardCreateDataTypeRef), values)
}
export const GiftCardDeleteDataTypeRef: TypeRef<types.GiftCardDeleteData> = new TypeRef("sys", 1810)

export function createGiftCardDeleteData(values: StrippedEntity<types.GiftCardDeleteData>): types.GiftCardDeleteData {
    return Object.assign(create(typeModels[GiftCardDeleteDataTypeRef.typeId], GiftCardDeleteDataTypeRef), values)
}
export const GiftCardCreateReturnTypeRef: TypeRef<types.GiftCardCreateReturn> = new TypeRef("sys", 1813)

export function createGiftCardCreateReturn(values: StrippedEntity<types.GiftCardCreateReturn>): types.GiftCardCreateReturn {
    return Object.assign(create(typeModels[GiftCardCreateReturnTypeRef.typeId], GiftCardCreateReturnTypeRef), values)
}
export const GiftCardRedeemDataTypeRef: TypeRef<types.GiftCardRedeemData> = new TypeRef("sys", 1817)

export function createGiftCardRedeemData(values: StrippedEntity<types.GiftCardRedeemData>): types.GiftCardRedeemData {
    return Object.assign(create(typeModels[GiftCardRedeemDataTypeRef.typeId], GiftCardRedeemDataTypeRef), values)
}
export const GiftCardRedeemGetReturnTypeRef: TypeRef<types.GiftCardRedeemGetReturn> = new TypeRef("sys", 1821)

export function createGiftCardRedeemGetReturn(values: StrippedEntity<types.GiftCardRedeemGetReturn>): types.GiftCardRedeemGetReturn {
    return Object.assign(create(typeModels[GiftCardRedeemGetReturnTypeRef.typeId], GiftCardRedeemGetReturnTypeRef), values)
}
export const Braintree3ds2RequestTypeRef: TypeRef<types.Braintree3ds2Request> = new TypeRef("sys", 1828)

export function createBraintree3ds2Request(values: StrippedEntity<types.Braintree3ds2Request>): types.Braintree3ds2Request {
    return Object.assign(create(typeModels[Braintree3ds2RequestTypeRef.typeId], Braintree3ds2RequestTypeRef), values)
}
export const Braintree3ds2ResponseTypeRef: TypeRef<types.Braintree3ds2Response> = new TypeRef("sys", 1833)

export function createBraintree3ds2Response(values: StrippedEntity<types.Braintree3ds2Response>): types.Braintree3ds2Response {
    return Object.assign(create(typeModels[Braintree3ds2ResponseTypeRef.typeId], Braintree3ds2ResponseTypeRef), values)
}
export const PaymentDataServicePostDataTypeRef: TypeRef<types.PaymentDataServicePostData> = new TypeRef("sys", 1837)

export function createPaymentDataServicePostData(values: StrippedEntity<types.PaymentDataServicePostData>): types.PaymentDataServicePostData {
    return Object.assign(create(typeModels[PaymentDataServicePostDataTypeRef.typeId], PaymentDataServicePostDataTypeRef), values)
}
export const PaymentDataServiceGetDataTypeRef: TypeRef<types.PaymentDataServiceGetData> = new TypeRef("sys", 1861)

export function createPaymentDataServiceGetData(values: StrippedEntity<types.PaymentDataServiceGetData>): types.PaymentDataServiceGetData {
    return Object.assign(create(typeModels[PaymentDataServiceGetDataTypeRef.typeId], PaymentDataServiceGetDataTypeRef), values)
}
export const TypeInfoTypeRef: TypeRef<types.TypeInfo> = new TypeRef("sys", 1869)

export function createTypeInfo(values: StrippedEntity<types.TypeInfo>): types.TypeInfo {
    return Object.assign(create(typeModels[TypeInfoTypeRef.typeId], TypeInfoTypeRef), values)
}
export const ArchiveRefTypeRef: TypeRef<types.ArchiveRef> = new TypeRef("sys", 1873)

export function createArchiveRef(values: StrippedEntity<types.ArchiveRef>): types.ArchiveRef {
    return Object.assign(create(typeModels[ArchiveRefTypeRef.typeId], ArchiveRefTypeRef), values)
}
export const ArchiveTypeTypeRef: TypeRef<types.ArchiveType> = new TypeRef("sys", 1876)

export function createArchiveType(values: StrippedEntity<types.ArchiveType>): types.ArchiveType {
    return Object.assign(create(typeModels[ArchiveTypeTypeRef.typeId], ArchiveTypeTypeRef), values)
}
export const BlobTypeRef: TypeRef<types.Blob> = new TypeRef("sys", 1882)

export function createBlob(values: StrippedEntity<types.Blob>): types.Blob {
    return Object.assign(create(typeModels[BlobTypeRef.typeId], BlobTypeRef), values)
}
export const WebauthnResponseDataTypeRef: TypeRef<types.WebauthnResponseData> = new TypeRef("sys", 1899)

export function createWebauthnResponseData(values: StrippedEntity<types.WebauthnResponseData>): types.WebauthnResponseData {
    return Object.assign(create(typeModels[WebauthnResponseDataTypeRef.typeId], WebauthnResponseDataTypeRef), values)
}
export const BlobReferenceTokenWrapperTypeRef: TypeRef<types.BlobReferenceTokenWrapper> = new TypeRef("sys", 1990)

export function createBlobReferenceTokenWrapper(values: StrippedEntity<types.BlobReferenceTokenWrapper>): types.BlobReferenceTokenWrapper {
    return Object.assign(create(typeModels[BlobReferenceTokenWrapperTypeRef.typeId], BlobReferenceTokenWrapperTypeRef), values)
}
export const CustomerAccountTerminationRequestTypeRef: TypeRef<types.CustomerAccountTerminationRequest> = new TypeRef("sys", 2005)

export function createCustomerAccountTerminationRequest(values: StrippedEntity<types.CustomerAccountTerminationRequest>): types.CustomerAccountTerminationRequest {
    return Object.assign(create(typeModels[CustomerAccountTerminationRequestTypeRef.typeId], CustomerAccountTerminationRequestTypeRef), values)
}
export const CustomerAccountTerminationPostInTypeRef: TypeRef<types.CustomerAccountTerminationPostIn> = new TypeRef("sys", 2015)

export function createCustomerAccountTerminationPostIn(values: StrippedEntity<types.CustomerAccountTerminationPostIn>): types.CustomerAccountTerminationPostIn {
    return Object.assign(create(typeModels[CustomerAccountTerminationPostInTypeRef.typeId], CustomerAccountTerminationPostInTypeRef), values)
}
export const CustomerAccountTerminationPostOutTypeRef: TypeRef<types.CustomerAccountTerminationPostOut> = new TypeRef("sys", 2018)

export function createCustomerAccountTerminationPostOut(values: StrippedEntity<types.CustomerAccountTerminationPostOut>): types.CustomerAccountTerminationPostOut {
    return Object.assign(create(typeModels[CustomerAccountTerminationPostOutTypeRef.typeId], CustomerAccountTerminationPostOutTypeRef), values)
}
export const MailAddressAvailabilityTypeRef: TypeRef<types.MailAddressAvailability> = new TypeRef("sys", 2026)

export function createMailAddressAvailability(values: StrippedEntity<types.MailAddressAvailability>): types.MailAddressAvailability {
    return Object.assign(create(typeModels[MailAddressAvailabilityTypeRef.typeId], MailAddressAvailabilityTypeRef), values)
}
export const MultipleMailAddressAvailabilityDataTypeRef: TypeRef<types.MultipleMailAddressAvailabilityData> = new TypeRef("sys", 2030)

export function createMultipleMailAddressAvailabilityData(values: StrippedEntity<types.MultipleMailAddressAvailabilityData>): types.MultipleMailAddressAvailabilityData {
    return Object.assign(create(typeModels[MultipleMailAddressAvailabilityDataTypeRef.typeId], MultipleMailAddressAvailabilityDataTypeRef), values)
}
export const MultipleMailAddressAvailabilityReturnTypeRef: TypeRef<types.MultipleMailAddressAvailabilityReturn> = new TypeRef("sys", 2033)

export function createMultipleMailAddressAvailabilityReturn(values: StrippedEntity<types.MultipleMailAddressAvailabilityReturn>): types.MultipleMailAddressAvailabilityReturn {
    return Object.assign(create(typeModels[MultipleMailAddressAvailabilityReturnTypeRef.typeId], MultipleMailAddressAvailabilityReturnTypeRef), values)
}
export const InstanceSessionKeyTypeRef: TypeRef<types.InstanceSessionKey> = new TypeRef("sys", 2037)

export function createInstanceSessionKey(values: StrippedEntity<types.InstanceSessionKey>): types.InstanceSessionKey {
    return Object.assign(create(typeModels[InstanceSessionKeyTypeRef.typeId], InstanceSessionKeyTypeRef), values)
}
export const BucketKeyTypeRef: TypeRef<types.BucketKey> = new TypeRef("sys", 2043)

export function createBucketKey(values: StrippedEntity<types.BucketKey>): types.BucketKey {
    return Object.assign(create(typeModels[BucketKeyTypeRef.typeId], BucketKeyTypeRef), values)
}
export const UpdateSessionKeysPostInTypeRef: TypeRef<types.UpdateSessionKeysPostIn> = new TypeRef("sys", 2049)

export function createUpdateSessionKeysPostIn(values: StrippedEntity<types.UpdateSessionKeysPostIn>): types.UpdateSessionKeysPostIn {
    return Object.assign(create(typeModels[UpdateSessionKeysPostInTypeRef.typeId], UpdateSessionKeysPostInTypeRef), values)
}
export const ReferralCodeGetInTypeRef: TypeRef<types.ReferralCodeGetIn> = new TypeRef("sys", 2062)

export function createReferralCodeGetIn(values: StrippedEntity<types.ReferralCodeGetIn>): types.ReferralCodeGetIn {
    return Object.assign(create(typeModels[ReferralCodeGetInTypeRef.typeId], ReferralCodeGetInTypeRef), values)
}
export const ReferralCodePostInTypeRef: TypeRef<types.ReferralCodePostIn> = new TypeRef("sys", 2065)

export function createReferralCodePostIn(values: StrippedEntity<types.ReferralCodePostIn>): types.ReferralCodePostIn {
    return Object.assign(create(typeModels[ReferralCodePostInTypeRef.typeId], ReferralCodePostInTypeRef), values)
}
export const ReferralCodePostOutTypeRef: TypeRef<types.ReferralCodePostOut> = new TypeRef("sys", 2067)

export function createReferralCodePostOut(values: StrippedEntity<types.ReferralCodePostOut>): types.ReferralCodePostOut {
    return Object.assign(create(typeModels[ReferralCodePostOutTypeRef.typeId], ReferralCodePostOutTypeRef), values)
}
export const DateWrapperTypeRef: TypeRef<types.DateWrapper> = new TypeRef("sys", 2073)

export function createDateWrapper(values: StrippedEntity<types.DateWrapper>): types.DateWrapper {
    return Object.assign(create(typeModels[DateWrapperTypeRef.typeId], DateWrapperTypeRef), values)
}
export const MailAddressAliasGetInTypeRef: TypeRef<types.MailAddressAliasGetIn> = new TypeRef("sys", 2095)

export function createMailAddressAliasGetIn(values: StrippedEntity<types.MailAddressAliasGetIn>): types.MailAddressAliasGetIn {
    return Object.assign(create(typeModels[MailAddressAliasGetInTypeRef.typeId], MailAddressAliasGetInTypeRef), values)
}
export const PlanConfigurationTypeRef: TypeRef<types.PlanConfiguration> = new TypeRef("sys", 2104)

export function createPlanConfiguration(values: StrippedEntity<types.PlanConfiguration>): types.PlanConfiguration {
    return Object.assign(create(typeModels[PlanConfigurationTypeRef.typeId], PlanConfigurationTypeRef), values)
}
export const PlanServiceGetOutTypeRef: TypeRef<types.PlanServiceGetOut> = new TypeRef("sys", 2115)

export function createPlanServiceGetOut(values: StrippedEntity<types.PlanServiceGetOut>): types.PlanServiceGetOut {
    return Object.assign(create(typeModels[PlanServiceGetOutTypeRef.typeId], PlanServiceGetOutTypeRef), values)
}
export const PublicKeyPutInTypeRef: TypeRef<types.PublicKeyPutIn> = new TypeRef("sys", 2150)

export function createPublicKeyPutIn(values: StrippedEntity<types.PublicKeyPutIn>): types.PublicKeyPutIn {
    return Object.assign(create(typeModels[PublicKeyPutInTypeRef.typeId], PublicKeyPutInTypeRef), values)
}
export const InvoiceDataItemTypeRef: TypeRef<types.InvoiceDataItem> = new TypeRef("sys", 2162)

export function createInvoiceDataItem(values: StrippedEntity<types.InvoiceDataItem>): types.InvoiceDataItem {
    return Object.assign(create(typeModels[InvoiceDataItemTypeRef.typeId], InvoiceDataItemTypeRef), values)
}
export const InvoiceDataGetOutTypeRef: TypeRef<types.InvoiceDataGetOut> = new TypeRef("sys", 2170)

export function createInvoiceDataGetOut(values: StrippedEntity<types.InvoiceDataGetOut>): types.InvoiceDataGetOut {
    return Object.assign(create(typeModels[InvoiceDataGetOutTypeRef.typeId], InvoiceDataGetOutTypeRef), values)
}
export const InvoiceDataGetInTypeRef: TypeRef<types.InvoiceDataGetIn> = new TypeRef("sys", 2185)

export function createInvoiceDataGetIn(values: StrippedEntity<types.InvoiceDataGetIn>): types.InvoiceDataGetIn {
    return Object.assign(create(typeModels[InvoiceDataGetInTypeRef.typeId], InvoiceDataGetInTypeRef), values)
}
export const ChangeKdfPostInTypeRef: TypeRef<types.ChangeKdfPostIn> = new TypeRef("sys", 2198)

export function createChangeKdfPostIn(values: StrippedEntity<types.ChangeKdfPostIn>): types.ChangeKdfPostIn {
    return Object.assign(create(typeModels[ChangeKdfPostInTypeRef.typeId], ChangeKdfPostInTypeRef), values)
}
export const GroupKeyTypeRef: TypeRef<types.GroupKey> = new TypeRef("sys", 2255)

export function createGroupKey(values: StrippedEntity<types.GroupKey>): types.GroupKey {
    return Object.assign(create(typeModels[GroupKeyTypeRef.typeId], GroupKeyTypeRef), values)
}
export const GroupKeysRefTypeRef: TypeRef<types.GroupKeysRef> = new TypeRef("sys", 2267)

export function createGroupKeysRef(values: StrippedEntity<types.GroupKeysRef>): types.GroupKeysRef {
    return Object.assign(create(typeModels[GroupKeysRefTypeRef.typeId], GroupKeysRefTypeRef), values)
}
export const KeyRotationTypeRef: TypeRef<types.KeyRotation> = new TypeRef("sys", 2283)

export function createKeyRotation(values: StrippedEntity<types.KeyRotation>): types.KeyRotation {
    return Object.assign(create(typeModels[KeyRotationTypeRef.typeId], KeyRotationTypeRef), values)
}
export const KeyRotationsRefTypeRef: TypeRef<types.KeyRotationsRef> = new TypeRef("sys", 2291)

export function createKeyRotationsRef(values: StrippedEntity<types.KeyRotationsRef>): types.KeyRotationsRef {
    return Object.assign(create(typeModels[KeyRotationsRefTypeRef.typeId], KeyRotationsRefTypeRef), values)
}
export const SurveyDataTypeRef: TypeRef<types.SurveyData> = new TypeRef("sys", 2295)

export function createSurveyData(values: StrippedEntity<types.SurveyData>): types.SurveyData {
    return Object.assign(create(typeModels[SurveyDataTypeRef.typeId], SurveyDataTypeRef), values)
}
export const IdTupleWrapperTypeRef: TypeRef<types.IdTupleWrapper> = new TypeRef("sys", 2315)

export function createIdTupleWrapper(values: StrippedEntity<types.IdTupleWrapper>): types.IdTupleWrapper {
    return Object.assign(create(typeModels[IdTupleWrapperTypeRef.typeId], IdTupleWrapperTypeRef), values)
}
export const UserGroupKeyDistributionTypeRef: TypeRef<types.UserGroupKeyDistribution> = new TypeRef("sys", 2320)

export function createUserGroupKeyDistribution(values: StrippedEntity<types.UserGroupKeyDistribution>): types.UserGroupKeyDistribution {
    return Object.assign(create(typeModels[UserGroupKeyDistributionTypeRef.typeId], UserGroupKeyDistributionTypeRef), values)
}
export const GroupKeyRotationDataTypeRef: TypeRef<types.GroupKeyRotationData> = new TypeRef("sys", 2328)

export function createGroupKeyRotationData(values: StrippedEntity<types.GroupKeyRotationData>): types.GroupKeyRotationData {
    return Object.assign(create(typeModels[GroupKeyRotationDataTypeRef.typeId], GroupKeyRotationDataTypeRef), values)
}
export const GroupKeyRotationPostInTypeRef: TypeRef<types.GroupKeyRotationPostIn> = new TypeRef("sys", 2338)

export function createGroupKeyRotationPostIn(values: StrippedEntity<types.GroupKeyRotationPostIn>): types.GroupKeyRotationPostIn {
    return Object.assign(create(typeModels[GroupKeyRotationPostInTypeRef.typeId], GroupKeyRotationPostInTypeRef), values)
}
export const GroupKeyRotationInfoGetOutTypeRef: TypeRef<types.GroupKeyRotationInfoGetOut> = new TypeRef("sys", 2342)

export function createGroupKeyRotationInfoGetOut(values: StrippedEntity<types.GroupKeyRotationInfoGetOut>): types.GroupKeyRotationInfoGetOut {
    return Object.assign(create(typeModels[GroupKeyRotationInfoGetOutTypeRef.typeId], GroupKeyRotationInfoGetOutTypeRef), values)
}
export const RecoverCodeDataTypeRef: TypeRef<types.RecoverCodeData> = new TypeRef("sys", 2346)

export function createRecoverCodeData(values: StrippedEntity<types.RecoverCodeData>): types.RecoverCodeData {
    return Object.assign(create(typeModels[RecoverCodeDataTypeRef.typeId], RecoverCodeDataTypeRef), values)
}
export const UserGroupKeyRotationDataTypeRef: TypeRef<types.UserGroupKeyRotationData> = new TypeRef("sys", 2352)

export function createUserGroupKeyRotationData(values: StrippedEntity<types.UserGroupKeyRotationData>): types.UserGroupKeyRotationData {
    return Object.assign(create(typeModels[UserGroupKeyRotationDataTypeRef.typeId], UserGroupKeyRotationDataTypeRef), values)
}
export const AdminGroupKeyRotationPostInTypeRef: TypeRef<types.AdminGroupKeyRotationPostIn> = new TypeRef("sys", 2364)

export function createAdminGroupKeyRotationPostIn(values: StrippedEntity<types.AdminGroupKeyRotationPostIn>): types.AdminGroupKeyRotationPostIn {
    return Object.assign(create(typeModels[AdminGroupKeyRotationPostInTypeRef.typeId], AdminGroupKeyRotationPostInTypeRef), values)
}
export const GroupKeyUpdateTypeRef: TypeRef<types.GroupKeyUpdate> = new TypeRef("sys", 2369)

export function createGroupKeyUpdate(values: StrippedEntity<types.GroupKeyUpdate>): types.GroupKeyUpdate {
    return Object.assign(create(typeModels[GroupKeyUpdateTypeRef.typeId], GroupKeyUpdateTypeRef), values)
}
export const GroupKeyUpdatesRefTypeRef: TypeRef<types.GroupKeyUpdatesRef> = new TypeRef("sys", 2380)

export function createGroupKeyUpdatesRef(values: StrippedEntity<types.GroupKeyUpdatesRef>): types.GroupKeyUpdatesRef {
    return Object.assign(create(typeModels[GroupKeyUpdatesRefTypeRef.typeId], GroupKeyUpdatesRefTypeRef), values)
}
export const PubEncKeyDataTypeRef: TypeRef<types.PubEncKeyData> = new TypeRef("sys", 2384)

export function createPubEncKeyData(values: StrippedEntity<types.PubEncKeyData>): types.PubEncKeyData {
    return Object.assign(create(typeModels[PubEncKeyDataTypeRef.typeId], PubEncKeyDataTypeRef), values)
}
export const GroupKeyUpdateDataTypeRef: TypeRef<types.GroupKeyUpdateData> = new TypeRef("sys", 2391)

export function createGroupKeyUpdateData(values: StrippedEntity<types.GroupKeyUpdateData>): types.GroupKeyUpdateData {
    return Object.assign(create(typeModels[GroupKeyUpdateDataTypeRef.typeId], GroupKeyUpdateDataTypeRef), values)
}
export const GroupMembershipKeyDataTypeRef: TypeRef<types.GroupMembershipKeyData> = new TypeRef("sys", 2398)

export function createGroupMembershipKeyData(values: StrippedEntity<types.GroupMembershipKeyData>): types.GroupMembershipKeyData {
    return Object.assign(create(typeModels[GroupMembershipKeyDataTypeRef.typeId], GroupMembershipKeyDataTypeRef), values)
}
export const MembershipPutInTypeRef: TypeRef<types.MembershipPutIn> = new TypeRef("sys", 2404)

export function createMembershipPutIn(values: StrippedEntity<types.MembershipPutIn>): types.MembershipPutIn {
    return Object.assign(create(typeModels[MembershipPutInTypeRef.typeId], MembershipPutInTypeRef), values)
}
export const GroupMembershipUpdateDataTypeRef: TypeRef<types.GroupMembershipUpdateData> = new TypeRef("sys", 2427)

export function createGroupMembershipUpdateData(values: StrippedEntity<types.GroupMembershipUpdateData>): types.GroupMembershipUpdateData {
    return Object.assign(create(typeModels[GroupMembershipUpdateDataTypeRef.typeId], GroupMembershipUpdateDataTypeRef), values)
}
export const AffiliatePartnerKpiMonthSummaryTypeRef: TypeRef<types.AffiliatePartnerKpiMonthSummary> = new TypeRef("sys", 2453)

export function createAffiliatePartnerKpiMonthSummary(values: StrippedEntity<types.AffiliatePartnerKpiMonthSummary>): types.AffiliatePartnerKpiMonthSummary {
    return Object.assign(create(typeModels[AffiliatePartnerKpiMonthSummaryTypeRef.typeId], AffiliatePartnerKpiMonthSummaryTypeRef), values)
}
export const AffiliatePartnerKpiServiceGetOutTypeRef: TypeRef<types.AffiliatePartnerKpiServiceGetOut> = new TypeRef("sys", 2461)

export function createAffiliatePartnerKpiServiceGetOut(values: StrippedEntity<types.AffiliatePartnerKpiServiceGetOut>): types.AffiliatePartnerKpiServiceGetOut {
    return Object.assign(create(typeModels[AffiliatePartnerKpiServiceGetOutTypeRef.typeId], AffiliatePartnerKpiServiceGetOutTypeRef), values)
}
export const UserGroupKeyRotationPostInTypeRef: TypeRef<types.UserGroupKeyRotationPostIn> = new TypeRef("sys", 2471)

export function createUserGroupKeyRotationPostIn(values: StrippedEntity<types.UserGroupKeyRotationPostIn>): types.UserGroupKeyRotationPostIn {
    return Object.assign(create(typeModels[UserGroupKeyRotationPostInTypeRef.typeId], UserGroupKeyRotationPostInTypeRef), values)
}
export const KeyMacTypeRef: TypeRef<types.KeyMac> = new TypeRef("sys", 2477)

export function createKeyMac(values: StrippedEntity<types.KeyMac>): types.KeyMac {
    return Object.assign(create(typeModels[KeyMacTypeRef.typeId], KeyMacTypeRef), values)
}
export const AppStoreSubscriptionGetOutTypeRef: TypeRef<types.AppStoreSubscriptionGetOut> = new TypeRef("sys", 2497)

export function createAppStoreSubscriptionGetOut(values: StrippedEntity<types.AppStoreSubscriptionGetOut>): types.AppStoreSubscriptionGetOut {
    return Object.assign(create(typeModels[AppStoreSubscriptionGetOutTypeRef.typeId], AppStoreSubscriptionGetOutTypeRef), values)
}
export const AppStoreSubscriptionGetInTypeRef: TypeRef<types.AppStoreSubscriptionGetIn> = new TypeRef("sys", 2500)

export function createAppStoreSubscriptionGetIn(values: StrippedEntity<types.AppStoreSubscriptionGetIn>): types.AppStoreSubscriptionGetIn {
    return Object.assign(create(typeModels[AppStoreSubscriptionGetInTypeRef.typeId], AppStoreSubscriptionGetInTypeRef), values)
}
export const VerifierTokenServiceOutTypeRef: TypeRef<types.VerifierTokenServiceOut> = new TypeRef("sys", 2510)

export function createVerifierTokenServiceOut(values: StrippedEntity<types.VerifierTokenServiceOut>): types.VerifierTokenServiceOut {
    return Object.assign(create(typeModels[VerifierTokenServiceOutTypeRef.typeId], VerifierTokenServiceOutTypeRef), values)
}
export const VerifierTokenServiceInTypeRef: TypeRef<types.VerifierTokenServiceIn> = new TypeRef("sys", 2517)

export function createVerifierTokenServiceIn(values: StrippedEntity<types.VerifierTokenServiceIn>): types.VerifierTokenServiceIn {
    return Object.assign(create(typeModels[VerifierTokenServiceInTypeRef.typeId], VerifierTokenServiceInTypeRef), values)
}
export const CalendarAdvancedRepeatRuleTypeRef: TypeRef<types.CalendarAdvancedRepeatRule> = new TypeRef("sys", 2521)

export function createCalendarAdvancedRepeatRule(values: StrippedEntity<types.CalendarAdvancedRepeatRule>): types.CalendarAdvancedRepeatRule {
    return Object.assign(create(typeModels[CalendarAdvancedRepeatRuleTypeRef.typeId], CalendarAdvancedRepeatRuleTypeRef), values)
}
export const AdminGroupKeyDistributionElementTypeRef: TypeRef<types.AdminGroupKeyDistributionElement> = new TypeRef("sys", 2531)

export function createAdminGroupKeyDistributionElement(values: StrippedEntity<types.AdminGroupKeyDistributionElement>): types.AdminGroupKeyDistributionElement {
    return Object.assign(create(typeModels[AdminGroupKeyDistributionElementTypeRef.typeId], AdminGroupKeyDistributionElementTypeRef), values)
}
export const AdminGroupKeyRotationPutInTypeRef: TypeRef<types.AdminGroupKeyRotationPutIn> = new TypeRef("sys", 2536)

export function createAdminGroupKeyRotationPutIn(values: StrippedEntity<types.AdminGroupKeyRotationPutIn>): types.AdminGroupKeyRotationPutIn {
    return Object.assign(create(typeModels[AdminGroupKeyRotationPutInTypeRef.typeId], AdminGroupKeyRotationPutInTypeRef), values)
}
export const PubDistributionKeyTypeRef: TypeRef<types.PubDistributionKey> = new TypeRef("sys", 2540)

export function createPubDistributionKey(values: StrippedEntity<types.PubDistributionKey>): types.PubDistributionKey {
    return Object.assign(create(typeModels[PubDistributionKeyTypeRef.typeId], PubDistributionKeyTypeRef), values)
}
export const AdminGroupKeyRotationGetOutTypeRef: TypeRef<types.AdminGroupKeyRotationGetOut> = new TypeRef("sys", 2546)

export function createAdminGroupKeyRotationGetOut(values: StrippedEntity<types.AdminGroupKeyRotationGetOut>): types.AdminGroupKeyRotationGetOut {
    return Object.assign(create(typeModels[AdminGroupKeyRotationGetOutTypeRef.typeId], AdminGroupKeyRotationGetOutTypeRef), values)
}
export const SurveyDataPostInTypeRef: TypeRef<types.SurveyDataPostIn> = new TypeRef("sys", 2563)

export function createSurveyDataPostIn(values: StrippedEntity<types.SurveyDataPostIn>): types.SurveyDataPostIn {
    return Object.assign(create(typeModels[SurveyDataPostInTypeRef.typeId], SurveyDataPostInTypeRef), values)
}
export const PatchTypeRef: TypeRef<types.Patch> = new TypeRef("sys", 2567)

export function createPatch(values: StrippedEntity<types.Patch>): types.Patch {
    return Object.assign(create(typeModels[PatchTypeRef.typeId], PatchTypeRef), values)
}
export const IdentityKeyPairTypeRef: TypeRef<types.IdentityKeyPair> = new TypeRef("sys", 2575)

export function createIdentityKeyPair(values: StrippedEntity<types.IdentityKeyPair>): types.IdentityKeyPair {
    return Object.assign(create(typeModels[IdentityKeyPairTypeRef.typeId], IdentityKeyPairTypeRef), values)
}
export const PublicKeySignatureTypeRef: TypeRef<types.PublicKeySignature> = new TypeRef("sys", 2582)

export function createPublicKeySignature(values: StrippedEntity<types.PublicKeySignature>): types.PublicKeySignature {
    return Object.assign(create(typeModels[PublicKeySignatureTypeRef.typeId], PublicKeySignatureTypeRef), values)
}
export const IdentityKeyGetInTypeRef: TypeRef<types.IdentityKeyGetIn> = new TypeRef("sys", 2590)

export function createIdentityKeyGetIn(values: StrippedEntity<types.IdentityKeyGetIn>): types.IdentityKeyGetIn {
    return Object.assign(create(typeModels[IdentityKeyGetInTypeRef.typeId], IdentityKeyGetInTypeRef), values)
}
export const IdentityKeyGetOutTypeRef: TypeRef<types.IdentityKeyGetOut> = new TypeRef("sys", 2595)

export function createIdentityKeyGetOut(values: StrippedEntity<types.IdentityKeyGetOut>): types.IdentityKeyGetOut {
    return Object.assign(create(typeModels[IdentityKeyGetOutTypeRef.typeId], IdentityKeyGetOutTypeRef), values)
}
export const IdentityKeyPostInTypeRef: TypeRef<types.IdentityKeyPostIn> = new TypeRef("sys", 2599)

export function createIdentityKeyPostIn(values: StrippedEntity<types.IdentityKeyPostIn>): types.IdentityKeyPostIn {
    return Object.assign(create(typeModels[IdentityKeyPostInTypeRef.typeId], IdentityKeyPostInTypeRef), values)
}
export const RolloutTypeRef: TypeRef<types.Rollout> = new TypeRef("sys", 2604)

export function createRollout(values: StrippedEntity<types.Rollout>): types.Rollout {
    return Object.assign(create(typeModels[RolloutTypeRef.typeId], RolloutTypeRef), values)
}
export const RolloutGetOutTypeRef: TypeRef<types.RolloutGetOut> = new TypeRef("sys", 2607)

export function createRolloutGetOut(values: StrippedEntity<types.RolloutGetOut>): types.RolloutGetOut {
    return Object.assign(create(typeModels[RolloutGetOutTypeRef.typeId], RolloutGetOutTypeRef), values)
}
export const PatchListTypeRef: TypeRef<types.PatchList> = new TypeRef("sys", 2614)

export function createPatchList(values: StrippedEntity<types.PatchList>): types.PatchList {
    return Object.assign(create(typeModels[PatchListTypeRef.typeId], PatchListTypeRef), values)
}
export const CaptchaChallengeTypeRef: TypeRef<types.CaptchaChallenge> = new TypeRef("sys", 2619)

export function createCaptchaChallenge(values: StrippedEntity<types.CaptchaChallenge>): types.CaptchaChallenge {
    return Object.assign(create(typeModels[CaptchaChallengeTypeRef.typeId], CaptchaChallengeTypeRef), values)
}
export const TimelockCaptchaGetInTypeRef: TypeRef<types.TimelockCaptchaGetIn> = new TypeRef("sys", 2629)

export function createTimelockCaptchaGetIn(values: StrippedEntity<types.TimelockCaptchaGetIn>): types.TimelockCaptchaGetIn {
    return Object.assign(create(typeModels[TimelockCaptchaGetInTypeRef.typeId], TimelockCaptchaGetInTypeRef), values)
}
export const TimelockCaptchaGetOutTypeRef: TypeRef<types.TimelockCaptchaGetOut> = new TypeRef("sys", 2632)

export function createTimelockCaptchaGetOut(values: StrippedEntity<types.TimelockCaptchaGetOut>): types.TimelockCaptchaGetOut {
    return Object.assign(create(typeModels[TimelockCaptchaGetOutTypeRef.typeId], TimelockCaptchaGetOutTypeRef), values)
}
export const ClientPerformanceInfoTypeRef: TypeRef<types.ClientPerformanceInfo> = new TypeRef("sys", 2641)

export function createClientPerformanceInfo(values: StrippedEntity<types.ClientPerformanceInfo>): types.ClientPerformanceInfo {
    return Object.assign(create(typeModels[ClientPerformanceInfoTypeRef.typeId], ClientPerformanceInfoTypeRef), values)
}
export const AbuseInfoTypeRef: TypeRef<types.AbuseInfo> = new TypeRef("sys", 2650)

export function createAbuseInfo(values: StrippedEntity<types.AbuseInfo>): types.AbuseInfo {
    return Object.assign(create(typeModels[AbuseInfoTypeRef.typeId], AbuseInfoTypeRef), values)
}
export const PartnerManagedCustomerTypeRef: TypeRef<types.PartnerManagedCustomer> = new TypeRef("sys", 2672)

export function createPartnerManagedCustomer(values: StrippedEntity<types.PartnerManagedCustomer>): types.PartnerManagedCustomer {
    return Object.assign(create(typeModels[PartnerManagedCustomerTypeRef.typeId], PartnerManagedCustomerTypeRef), values)
}
export const AdAttributionTypeRef: TypeRef<types.AdAttribution> = new TypeRef("sys", 2684)

export function createAdAttribution(values: StrippedEntity<types.AdAttribution>): types.AdAttribution {
    return Object.assign(create(typeModels[AdAttributionTypeRef.typeId], AdAttributionTypeRef), values)
}
export const OperationStatusUpdateTypeRef: TypeRef<types.OperationStatusUpdate> = new TypeRef("sys", 2692)

export function createOperationStatusUpdate(values: StrippedEntity<types.OperationStatusUpdate>): types.OperationStatusUpdate {
    return Object.assign(create(typeModels[OperationStatusUpdateTypeRef.typeId], OperationStatusUpdateTypeRef), values)
}
