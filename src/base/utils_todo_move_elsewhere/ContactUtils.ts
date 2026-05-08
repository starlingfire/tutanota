import * as tutanotaTypeRefs from "../../entities/tutanota/TypeRefs"
import { ContactCustomDateType, ContactRelationshipType, ContactSocialType } from "@tutao/app-env"
import { downcast } from "@tutao/utils"

export const getContactSocialType = (contactSocialId: tutanotaTypeRefs.ContactSocialId): ContactSocialType => downcast(contactSocialId.type)
export const getCustomDateType = (customDate: tutanotaTypeRefs.ContactCustomDate): ContactCustomDateType => downcast(customDate.type)
export const getRelationshipType = (relationship: tutanotaTypeRefs.ContactRelationship): ContactRelationshipType => downcast(relationship.type)
