// This is an automatically generated file, please do not edit by hand!

import { TypeRef } from "../../meta/TypeRef.js"
import { create, StrippedEntity } from "../../meta/EntityUtils.js"
import { default as typeModels } from "./TypeModels.js"
import * as types from "./types.d.js"

export const ReadCounterDataTypeRef: TypeRef<types.ReadCounterData> = new TypeRef("monitor", 12)

export function createReadCounterData(values: StrippedEntity<types.ReadCounterData>): types.ReadCounterData {
    return Object.assign(create(typeModels[ReadCounterDataTypeRef.typeId], ReadCounterDataTypeRef), values)
}
export const ReadCounterReturnTypeRef: TypeRef<types.ReadCounterReturn> = new TypeRef("monitor", 16)

export function createReadCounterReturn(values: StrippedEntity<types.ReadCounterReturn>): types.ReadCounterReturn {
    return Object.assign(create(typeModels[ReadCounterReturnTypeRef.typeId], ReadCounterReturnTypeRef), values)
}
export const WriteCounterDataTypeRef: TypeRef<types.WriteCounterData> = new TypeRef("monitor", 49)

export function createWriteCounterData(values: StrippedEntity<types.WriteCounterData>): types.WriteCounterData {
    return Object.assign(create(typeModels[WriteCounterDataTypeRef.typeId], WriteCounterDataTypeRef), values)
}
export const ApprovalMailTypeRef: TypeRef<types.ApprovalMail> = new TypeRef("monitor", 221)

export function createApprovalMail(values: StrippedEntity<types.ApprovalMail>): types.ApprovalMail {
    return Object.assign(create(typeModels[ApprovalMailTypeRef.typeId], ApprovalMailTypeRef), values)
}
export const CounterValueTypeRef: TypeRef<types.CounterValue> = new TypeRef("monitor", 300)

export function createCounterValue(values: StrippedEntity<types.CounterValue>): types.CounterValue {
    return Object.assign(create(typeModels[CounterValueTypeRef.typeId], CounterValueTypeRef), values)
}
export const ErrorReportFileTypeRef: TypeRef<types.ErrorReportFile> = new TypeRef("monitor", 305)

export function createErrorReportFile(values: StrippedEntity<types.ErrorReportFile>): types.ErrorReportFile {
    return Object.assign(create(typeModels[ErrorReportFileTypeRef.typeId], ErrorReportFileTypeRef), values)
}
export const ErrorReportDataTypeRef: TypeRef<types.ErrorReportData> = new TypeRef("monitor", 316)

export function createErrorReportData(values: StrippedEntity<types.ErrorReportData>): types.ErrorReportData {
    return Object.assign(create(typeModels[ErrorReportDataTypeRef.typeId], ErrorReportDataTypeRef), values)
}
export const ReportErrorInTypeRef: TypeRef<types.ReportErrorIn> = new TypeRef("monitor", 335)

export function createReportErrorIn(values: StrippedEntity<types.ReportErrorIn>): types.ReportErrorIn {
    return Object.assign(create(typeModels[ReportErrorInTypeRef.typeId], ReportErrorInTypeRef), values)
}
