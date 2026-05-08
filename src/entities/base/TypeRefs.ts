// This is an automatically generated file, please do not edit by hand!

import { TypeRef } from "../../meta/TypeRef.js"
import { create, StrippedEntity } from "../../meta/EntityUtils.js"
import { default as typeModels } from "./TypeModels.js"
import * as types from "./types.d.js"

export const PersistenceResourcePostReturnTypeRef: TypeRef<types.PersistenceResourcePostReturn> = new TypeRef("base", 0)

export function createPersistenceResourcePostReturn(values: StrippedEntity<types.PersistenceResourcePostReturn>): types.PersistenceResourcePostReturn {
    return Object.assign(create(typeModels[PersistenceResourcePostReturnTypeRef.typeId], PersistenceResourcePostReturnTypeRef), values)
}
