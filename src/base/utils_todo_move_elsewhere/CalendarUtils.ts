import * as tutanotaTypeRefs from "../../entities/tutanota/TypeRefs"
import { WeekStart } from "@tutao/app-env"
import { downcast } from "@tutao/utils"
import { CalendarAttendeeStatus } from "@tutao/entities/tutanota"

export function getWeekStart(userSettings: tutanotaTypeRefs.UserSettingsGroupRoot): WeekStart {
	return downcast(userSettings.startOfTheWeek)
}
export function getAttendeeStatus(attendee: tutanotaTypeRefs.CalendarEventAttendee): CalendarAttendeeStatus {
	return downcast(attendee.status)
}
