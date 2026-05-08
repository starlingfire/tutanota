// This is an automatically generated file, please do not edit by hand!

import { TypeRef } from "../../meta/TypeRef.js"
import { create, StrippedEntity } from "../../meta/EntityUtils.js"
import { default as typeModels } from "./TypeModels.js"
import * as types from "./types.d.js"

export const DriveFolderTypeRef: TypeRef<types.DriveFolder> = new TypeRef("drive", 0)

export function createDriveFolder(values: StrippedEntity<types.DriveFolder>): types.DriveFolder {
    return Object.assign(create(typeModels[DriveFolderTypeRef.typeId], DriveFolderTypeRef), values)
}
export const DriveFileTypeRef: TypeRef<types.DriveFile> = new TypeRef("drive", 14)

export function createDriveFile(values: StrippedEntity<types.DriveFile>): types.DriveFile {
    return Object.assign(create(typeModels[DriveFileTypeRef.typeId], DriveFileTypeRef), values)
}
export const DriveFileRefTypeRef: TypeRef<types.DriveFileRef> = new TypeRef("drive", 30)

export function createDriveFileRef(values: StrippedEntity<types.DriveFileRef>): types.DriveFileRef {
    return Object.assign(create(typeModels[DriveFileRefTypeRef.typeId], DriveFileRefTypeRef), values)
}
export const DriveFileBagTypeRef: TypeRef<types.DriveFileBag> = new TypeRef("drive", 39)

export function createDriveFileBag(values: StrippedEntity<types.DriveFileBag>): types.DriveFileBag {
    return Object.assign(create(typeModels[DriveFileBagTypeRef.typeId], DriveFileBagTypeRef), values)
}
export const DriveFolderBagTypeRef: TypeRef<types.DriveFolderBag> = new TypeRef("drive", 42)

export function createDriveFolderBag(values: StrippedEntity<types.DriveFolderBag>): types.DriveFolderBag {
    return Object.assign(create(typeModels[DriveFolderBagTypeRef.typeId], DriveFolderBagTypeRef), values)
}
export const DriveGroupRootTypeRef: TypeRef<types.DriveGroupRoot> = new TypeRef("drive", 45)

export function createDriveGroupRoot(values: StrippedEntity<types.DriveGroupRoot>): types.DriveGroupRoot {
    return Object.assign(create(typeModels[DriveGroupRootTypeRef.typeId], DriveGroupRootTypeRef), values)
}
export const DriveUploadedFileTypeRef: TypeRef<types.DriveUploadedFile> = new TypeRef("drive", 55)

export function createDriveUploadedFile(values: StrippedEntity<types.DriveUploadedFile>): types.DriveUploadedFile {
    return Object.assign(create(typeModels[DriveUploadedFileTypeRef.typeId], DriveUploadedFileTypeRef), values)
}
export const DrivePostInTypeRef: TypeRef<types.DrivePostIn> = new TypeRef("drive", 61)

export function createDrivePostIn(values: StrippedEntity<types.DrivePostIn>): types.DrivePostIn {
    return Object.assign(create(typeModels[DrivePostInTypeRef.typeId], DrivePostInTypeRef), values)
}
export const DriveItemPostInTypeRef: TypeRef<types.DriveItemPostIn> = new TypeRef("drive", 67)

export function createDriveItemPostIn(values: StrippedEntity<types.DriveItemPostIn>): types.DriveItemPostIn {
    return Object.assign(create(typeModels[DriveItemPostInTypeRef.typeId], DriveItemPostInTypeRef), values)
}
export const DriveItemPostOutTypeRef: TypeRef<types.DriveItemPostOut> = new TypeRef("drive", 71)

export function createDriveItemPostOut(values: StrippedEntity<types.DriveItemPostOut>): types.DriveItemPostOut {
    return Object.assign(create(typeModels[DriveItemPostOutTypeRef.typeId], DriveItemPostOutTypeRef), values)
}
export const DriveItemPutInTypeRef: TypeRef<types.DriveItemPutIn> = new TypeRef("drive", 74)

export function createDriveItemPutIn(values: StrippedEntity<types.DriveItemPutIn>): types.DriveItemPutIn {
    return Object.assign(create(typeModels[DriveItemPutInTypeRef.typeId], DriveItemPutInTypeRef), values)
}
export const DriveItemDeleteInTypeRef: TypeRef<types.DriveItemDeleteIn> = new TypeRef("drive", 79)

export function createDriveItemDeleteIn(values: StrippedEntity<types.DriveItemDeleteIn>): types.DriveItemDeleteIn {
    return Object.assign(create(typeModels[DriveItemDeleteInTypeRef.typeId], DriveItemDeleteInTypeRef), values)
}
export const DriveFolderServicePostInTypeRef: TypeRef<types.DriveFolderServicePostIn> = new TypeRef("drive", 84)

export function createDriveFolderServicePostIn(values: StrippedEntity<types.DriveFolderServicePostIn>): types.DriveFolderServicePostIn {
    return Object.assign(create(typeModels[DriveFolderServicePostInTypeRef.typeId], DriveFolderServicePostInTypeRef), values)
}
export const DriveFolderServicePostOutTypeRef: TypeRef<types.DriveFolderServicePostOut> = new TypeRef("drive", 89)

export function createDriveFolderServicePostOut(values: StrippedEntity<types.DriveFolderServicePostOut>): types.DriveFolderServicePostOut {
    return Object.assign(create(typeModels[DriveFolderServicePostOutTypeRef.typeId], DriveFolderServicePostOutTypeRef), values)
}
export const DriveRenameDataTypeRef: TypeRef<types.DriveRenameData> = new TypeRef("drive", 92)

export function createDriveRenameData(values: StrippedEntity<types.DriveRenameData>): types.DriveRenameData {
    return Object.assign(create(typeModels[DriveRenameDataTypeRef.typeId], DriveRenameDataTypeRef), values)
}
export const DriveFolderServicePutInTypeRef: TypeRef<types.DriveFolderServicePutIn> = new TypeRef("drive", 97)

export function createDriveFolderServicePutIn(values: StrippedEntity<types.DriveFolderServicePutIn>): types.DriveFolderServicePutIn {
    return Object.assign(create(typeModels[DriveFolderServicePutInTypeRef.typeId], DriveFolderServicePutInTypeRef), values)
}
export const DriveFolderServiceDeleteInTypeRef: TypeRef<types.DriveFolderServiceDeleteIn> = new TypeRef("drive", 101)

export function createDriveFolderServiceDeleteIn(values: StrippedEntity<types.DriveFolderServiceDeleteIn>): types.DriveFolderServiceDeleteIn {
    return Object.assign(create(typeModels[DriveFolderServiceDeleteInTypeRef.typeId], DriveFolderServiceDeleteInTypeRef), values)
}
export const DriveCopyServicePostInTypeRef: TypeRef<types.DriveCopyServicePostIn> = new TypeRef("drive", 107)

export function createDriveCopyServicePostIn(values: StrippedEntity<types.DriveCopyServicePostIn>): types.DriveCopyServicePostIn {
    return Object.assign(create(typeModels[DriveCopyServicePostInTypeRef.typeId], DriveCopyServicePostInTypeRef), values)
}
export const DriveCopyServicePostOutTypeRef: TypeRef<types.DriveCopyServicePostOut> = new TypeRef("drive", 115)

export function createDriveCopyServicePostOut(values: StrippedEntity<types.DriveCopyServicePostOut>): types.DriveCopyServicePostOut {
    return Object.assign(create(typeModels[DriveCopyServicePostOutTypeRef.typeId], DriveCopyServicePostOutTypeRef), values)
}
export const DriveItemServiceDeleteOutTypeRef: TypeRef<types.DriveItemServiceDeleteOut> = new TypeRef("drive", 118)

export function createDriveItemServiceDeleteOut(values: StrippedEntity<types.DriveItemServiceDeleteOut>): types.DriveItemServiceDeleteOut {
    return Object.assign(create(typeModels[DriveItemServiceDeleteOutTypeRef.typeId], DriveItemServiceDeleteOutTypeRef), values)
}
