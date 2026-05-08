// This is an automatically generated file, please do not edit by hand!
		
import { TypeRef } from "../../meta/TypeRef.js"


export type ReadCounterData = {
	_type: TypeRef<ReadCounterData>;
	_original?: ReadCounterData

	_format: NumberString;
	rowName: string;
	columnName: null | Id;
	counterType: NumberString;
}
export type ReadCounterReturn = {
	_type: TypeRef<ReadCounterReturn>;
	_original?: ReadCounterReturn

	_format: NumberString;
	value: null | NumberString;

	counterValues: CounterValue[];
}
export type WriteCounterData = {
	_type: TypeRef<WriteCounterData>;
	_original?: WriteCounterData

	_format: NumberString;
	row: string;
	column: Id;
	value: NumberString;
	counterType: null | NumberString;
}
export type ApprovalMail = {
	_type: TypeRef<ApprovalMail>;
	_original?: ApprovalMail

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	range: null | string;
	date: null | Date;
	text: string;

	customer: null | Id;
}
export type CounterValue = {
	_type: TypeRef<CounterValue>;
	_original?: CounterValue

	_id: Id;
	counterId: Id;
	value: NumberString;
}
export type ErrorReportFile = {
	_type: TypeRef<ErrorReportFile>;
	_original?: ErrorReportFile

	_id: Id;
	name: string;
	content: string;
}
export type ErrorReportData = {
	_type: TypeRef<ErrorReportData>;
	_original?: ErrorReportData

	_id: Id;
	time: Date;
	appVersion: string;
	clientType: NumberString;
	userId: null | string;
	errorClass: string;
	errorMessage: null | string;
	stackTrace: string;
	userMessage: null | string;
	additionalInfo: string;
}
export type ReportErrorIn = {
	_type: TypeRef<ReportErrorIn>;
	_original?: ReportErrorIn

	_format: NumberString;

	data: ErrorReportData;
	files: ErrorReportFile[];
}
