// This is an automatically generated file, please do not edit by hand!
		
import { TypeRef } from "../../meta/TypeRef.js"
import { Blob } from '../sys/TypeRefs.js'
import { BlobReferenceTokenWrapper } from '../sys/TypeRefs.js'

export type DriveFolder = {
	_type: TypeRef<DriveFolder>;
	_errors: Object;
	_original?: DriveFolder

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	_ownerKeyVersion: null | NumberString;
	type: NumberString;
	name: string;
	createdDate: Date;
	updatedDate: Date;

	parent: null | IdTuple;
	originalParent: null | IdTuple;
	files: Id;
}
export type DriveFile = {
	_type: TypeRef<DriveFile>;
	_errors: Object;
	_original?: DriveFile

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerEncSessionKey: null | Uint8Array;
	_ownerKeyVersion: null | NumberString;
	name: string;
	size: NumberString;
	mimeType: string;
	createdDate: Date;
	updatedDate: Date;

	folder: IdTuple;
	blobs: Blob[];
	originalParent: null | IdTuple;
}
export type DriveFileRef = {
	_type: TypeRef<DriveFileRef>;
	_original?: DriveFileRef

	_id: IdTuple;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;

	file: null | IdTuple;
	folder: null | IdTuple;
}
export type DriveFileBag = {
	_type: TypeRef<DriveFileBag>;
	_original?: DriveFileBag

	_id: Id;

	files: Id;
}
export type DriveFolderBag = {
	_type: TypeRef<DriveFolderBag>;
	_original?: DriveFolderBag

	_id: Id;

	folders: Id;
}
export type DriveGroupRoot = {
	_type: TypeRef<DriveGroupRoot>;
	_original?: DriveGroupRoot

	_id: Id;
	_permissions: Id;
	_format: NumberString;
	_ownerGroup: null | Id;

	fileBags: DriveFileBag[];
	folderBags: DriveFolderBag[];
	root: IdTuple;
	trash: IdTuple;
}
export type DriveUploadedFile = {
	_type: TypeRef<DriveUploadedFile>;
	_original?: DriveUploadedFile

	_id: Id;
	fileName: string;
	mimeType: string;
	ownerEncSessionKey: Uint8Array;
	ownerKeyVersion: NumberString;

	referenceTokens: BlobReferenceTokenWrapper[];
}
export type DrivePostIn = {
	_type: TypeRef<DrivePostIn>;
	_original?: DrivePostIn

	_format: NumberString;
	ownerEncRootFolderSessionKey: Uint8Array;
	ownerEncTrashFolderSessionKey: Uint8Array;
	ownerKeyVersion: NumberString;

	fileGroupId: Id;
}
export type DriveItemPostIn = {
	_type: TypeRef<DriveItemPostIn>;
	_errors: Object;
	_original?: DriveItemPostIn

	_format: NumberString;

	parent: IdTuple;
	uploadedFile: DriveUploadedFile;
}
export type DriveItemPostOut = {
	_type: TypeRef<DriveItemPostOut>;
	_original?: DriveItemPostOut

	_format: NumberString;

	createdFile: IdTuple;
}
export type DriveItemPutIn = {
	_type: TypeRef<DriveItemPutIn>;
	_errors: Object;
	_original?: DriveItemPutIn

	_format: NumberString;
	newName: string;

	file: null | IdTuple;
	folder: null | IdTuple;
}
export type DriveItemDeleteIn = {
	_type: TypeRef<DriveItemDeleteIn>;
	_original?: DriveItemDeleteIn

	_format: NumberString;

	files: IdTuple[];
	folders: IdTuple[];
}
export type DriveFolderServicePostIn = {
	_type: TypeRef<DriveFolderServicePostIn>;
	_errors: Object;
	_original?: DriveFolderServicePostIn

	_format: NumberString;
	folderName: string;
	ownerEncSessionKey: Uint8Array;
	ownerKeyVersion: NumberString;

	parent: IdTuple;
}
export type DriveFolderServicePostOut = {
	_type: TypeRef<DriveFolderServicePostOut>;
	_original?: DriveFolderServicePostOut

	_format: NumberString;

	folder: IdTuple;
}
export type DriveRenameData = {
	_type: TypeRef<DriveRenameData>;
	_original?: DriveRenameData

	_id: Id;
	encNewName: null | Uint8Array;

	file: null | IdTuple;
	folder: null | IdTuple;
}
export type DriveFolderServicePutIn = {
	_type: TypeRef<DriveFolderServicePutIn>;
	_original?: DriveFolderServicePutIn

	_format: NumberString;

	items: DriveRenameData[];
	destination: IdTuple;
}
export type DriveFolderServiceDeleteIn = {
	_type: TypeRef<DriveFolderServiceDeleteIn>;
	_original?: DriveFolderServiceDeleteIn

	_format: NumberString;
	restore: boolean;

	files: IdTuple[];
	folders: IdTuple[];
}
export type DriveCopyServicePostIn = {
	_type: TypeRef<DriveCopyServicePostIn>;
	_original?: DriveCopyServicePostIn

	_format: NumberString;

	items: DriveRenameData[];
	destination: IdTuple;
}
export type DriveCopyServicePostOut = {
	_type: TypeRef<DriveCopyServicePostOut>;
	_original?: DriveCopyServicePostOut

	_format: NumberString;
	operationId: Id;
}
export type DriveItemServiceDeleteOut = {
	_type: TypeRef<DriveItemServiceDeleteOut>;
	_original?: DriveItemServiceDeleteOut

	_format: NumberString;
	operationId: Id;
}
