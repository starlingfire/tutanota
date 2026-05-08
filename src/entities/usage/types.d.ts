// This is an automatically generated file, please do not edit by hand!
		
import { TypeRef } from "../../meta/TypeRef.js"


export type UsageTestMetricConfigValue = {
	_type: TypeRef<UsageTestMetricConfigValue>;
	_original?: UsageTestMetricConfigValue

	_id: Id;
	key: string;
	value: string;
}
export type UsageTestMetricConfig = {
	_type: TypeRef<UsageTestMetricConfig>;
	_original?: UsageTestMetricConfig

	_id: Id;
	name: string;
	type: NumberString;

	configValues: UsageTestMetricConfigValue[];
}
export type UsageTestMetricData = {
	_type: TypeRef<UsageTestMetricData>;
	_original?: UsageTestMetricData

	_id: Id;
	name: string;
	value: string;
}
export type UsageTestStage = {
	_type: TypeRef<UsageTestStage>;
	_original?: UsageTestStage

	_id: Id;
	name: string;
	minPings: NumberString;
	maxPings: NumberString;
	isFinalStage: boolean;

	metrics: UsageTestMetricConfig[];
}
export type UsageTestAssignmentIn = {
	_type: TypeRef<UsageTestAssignmentIn>;
	_original?: UsageTestAssignmentIn

	_format: NumberString;
	testDeviceId: null | Id;
}
export type UsageTestAssignment = {
	_type: TypeRef<UsageTestAssignment>;
	_original?: UsageTestAssignment

	_id: Id;
	testId: Id;
	name: string;
	variant: null | NumberString;
	sendPings: boolean;
	variantName: null | string;

	stages: UsageTestStage[];
}
export type UsageTestAssignmentOut = {
	_type: TypeRef<UsageTestAssignmentOut>;
	_original?: UsageTestAssignmentOut

	_format: NumberString;
	testDeviceId: Id;

	assignments: UsageTestAssignment[];
}
export type UsageTestParticipationIn = {
	_type: TypeRef<UsageTestParticipationIn>;
	_original?: UsageTestParticipationIn

	_format: NumberString;
	testId: Id;
	stage: NumberString;
	testDeviceId: Id;
	isFinalPingForStage: boolean;

	metrics: UsageTestMetricData[];
}
export type UsageTestParticipationOut = {
	_type: TypeRef<UsageTestParticipationOut>;
	_original?: UsageTestParticipationOut

	_format: NumberString;
	pingListId: Id;
	pingId: Id;
}
export type UsageTestParticipationDeleteIn = {
	_type: TypeRef<UsageTestParticipationDeleteIn>;
	_original?: UsageTestParticipationDeleteIn

	_format: NumberString;
	testId: Id;
	testDeviceId: Id;
	pingListId: Id;
	pingId: Id;
}
