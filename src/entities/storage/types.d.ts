// This is an automatically generated file, please do not edit by hand!
		
import { TypeRef } from "../../meta/TypeRef.js"
import { BlobReferenceTokenWrapper } from '../sys/TypeRefs.js'
import { Blob } from '../sys/TypeRefs.js'

export type BlobGetIn = {
	_type: TypeRef<BlobGetIn>;
	_original?: BlobGetIn

	_format: NumberString;
	archiveId: Id;
	blobId: null | Id;

	blobIds: BlobId[];
}
export type BlobWriteData = {
	_type: TypeRef<BlobWriteData>;
	_original?: BlobWriteData

	_id: Id;
	archiveOwnerGroup: Id;
}
export type BlobAccessTokenPostIn = {
	_type: TypeRef<BlobAccessTokenPostIn>;
	_original?: BlobAccessTokenPostIn

	_format: NumberString;
	archiveDataType: null | NumberString;

	write: null | BlobWriteData;
	read: null | BlobReadData;
}
export type BlobAccessTokenPostOut = {
	_type: TypeRef<BlobAccessTokenPostOut>;
	_original?: BlobAccessTokenPostOut

	_format: NumberString;

	blobAccessInfo: BlobServerAccessInfo;
}
export type BlobReferencePutIn = {
	_type: TypeRef<BlobReferencePutIn>;
	_original?: BlobReferencePutIn

	_format: NumberString;
	instanceListId: null | Id;
	instanceId: Id;
	archiveDataType: NumberString;

	referenceTokens: BlobReferenceTokenWrapper[];
}
export type BlobReferenceDeleteIn = {
	_type: TypeRef<BlobReferenceDeleteIn>;
	_original?: BlobReferenceDeleteIn

	_format: NumberString;
	instanceListId: null | Id;
	instanceId: Id;
	archiveDataType: NumberString;

	blobs: Blob[];
}
export type BlobPostOut = {
	_type: TypeRef<BlobPostOut>;
	_original?: BlobPostOut

	_format: NumberString;
	blobReferenceToken: null | string;

	blobReferenceTokens: BlobReferenceTokenWrapper[];
}
export type BlobArchiveRef = {
	_type: TypeRef<BlobArchiveRef>;
	_original?: BlobArchiveRef

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;

	archive: Id;
}
export type BlobId = {
	_type: TypeRef<BlobId>;
	_original?: BlobId

	_id: Id;
	blobId: Id;
}
export type BlobServerUrl = {
	_type: TypeRef<BlobServerUrl>;
	_original?: BlobServerUrl

	_id: Id;
	url: string;
}
export type BlobServerAccessInfo = {
	_type: TypeRef<BlobServerAccessInfo>;
	_original?: BlobServerAccessInfo

	_id: Id;
	blobAccessToken: string;
	expires: Date;
	tokenKind: NumberString;

	servers: BlobServerUrl[];
}
export type InstanceId = {
	_type: TypeRef<InstanceId>;
	_original?: InstanceId

	_id: Id;
	instanceId: null | Id;
}
export type BlobReadData = {
	_type: TypeRef<BlobReadData>;
	_original?: BlobReadData

	_id: Id;
	archiveId: Id;
	instanceListId: null | Id;

	instanceIds: InstanceId[];
}
