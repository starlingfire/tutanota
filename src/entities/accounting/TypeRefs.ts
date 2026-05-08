// This is an automatically generated file, please do not edit by hand!

import { TypeRef } from "../../meta/TypeRef.js"
import { create, StrippedEntity } from "../../meta/EntityUtils.js"
import { default as typeModels } from "./TypeModels.js"
import * as types from "./types.d.js"

export const CustomerAccountPostingTypeRef: TypeRef<types.CustomerAccountPosting> = new TypeRef("accounting", 79)

export function createCustomerAccountPosting(values: StrippedEntity<types.CustomerAccountPosting>): types.CustomerAccountPosting {
    return Object.assign(create(typeModels[CustomerAccountPostingTypeRef.typeId], CustomerAccountPostingTypeRef), values)
}
export const CustomerAccountReturnTypeRef: TypeRef<types.CustomerAccountReturn> = new TypeRef("accounting", 86)

export function createCustomerAccountReturn(values: StrippedEntity<types.CustomerAccountReturn>): types.CustomerAccountReturn {
    return Object.assign(create(typeModels[CustomerAccountReturnTypeRef.typeId], CustomerAccountReturnTypeRef), values)
}
