import * as tutanotaTypeRefs from "../../entities/tutanota/TypeRefs"
import { CalendarAttendeeStatus, WeekStart } from "@tutao/app-env"
import { downcast } from "@tutao/utils"

export function getWeekStart(userSettings: tutanotaTypeRefs.UserSettingsGroupRoot): WeekStart {
	return downcast(userSettings.startOfTheWeek)
}
export function getAttendeeStatus(attendee: tutanotaTypeRefs.CalendarEventAttendee): CalendarAttendeeStatus {
	return downcast(attendee.status)
}
