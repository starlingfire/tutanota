import * as tutanotaTypeRefs from "../../entities/tutanota/TypeRefs"
import { downcast } from "@tutao/utils"
import { ContactCustomDateType, ContactRelationshipType, ContactSocialType } from "@tutao/entities/tutanota"
import { ContactCustomDate, ContactRelationship, ContactSocialId } from "../../entities/tutanota/TypeRefs"

export const getContactSocialType = (contactSocialId: ContactSocialId): ContactSocialType => downcast(contactSocialId.type)
export const getCustomDateType = (customDate: ContactCustomDate): ContactCustomDateType => downcast(customDate.type)
export const getRelationshipType = (relationship: ContactRelationship): ContactRelationshipType => downcast(relationship.type)
