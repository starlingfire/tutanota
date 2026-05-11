import * as tutanotaTypeRefs from "../../entities/tutanota/TypeRefs"
import { downcast } from "@tutao/utils"
import { ContactCustomDateType, ContactRelationshipType, ContactSocialType } from "@tutao/entities/tutanota"

export const getContactSocialType = (contactSocialId: tutanotaTypeRefs.ContactSocialId): ContactSocialType => downcast(contactSocialId.type)
export const getCustomDateType = (customDate: tutanotaTypeRefs.ContactCustomDate): ContactCustomDateType => downcast(customDate.type)
export const getRelationshipType = (relationship: tutanotaTypeRefs.ContactRelationship): ContactRelationshipType => downcast(relationship.type)
