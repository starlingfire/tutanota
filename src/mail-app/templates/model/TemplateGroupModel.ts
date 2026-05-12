import { tutanotaTypeRefs } from "../../../meta"
import { sysTypeRefs } from "../../../meta"

export type TemplateGroupInstance = {
	group: sysTypeRefs.Group
	groupInfo: sysTypeRefs.GroupInfo
	groupRoot: TemplateGroupRoot
	groupMembership: sysTypeRefs.GroupMembership
}
