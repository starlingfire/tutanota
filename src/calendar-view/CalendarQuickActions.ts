import { Router } from "@tutao/main"
import { type MailboxDetail, MailboxModel } from "@tutao/main"
import { lang } from "@tutao/main"
import { CalendarEventModel, CalendarOperation } from "@tutao/date-gui"
import { CALENDAR_PREFIX } from "@tutao/main"
import { getEventWithDefaultTimes } from "@tutao/common"
import { EventEditorDialog } from "@tutao/date-gui"
import { LoginController } from "@tutao/main"
import { CalendarModel } from "@tutao/date-gui"
import { showNotAvailableForFreeDialog } from "@tutao/main"
import { type CalendarProperties, showCreateEditCalendarDialog } from "@tutao/date-gui"
import { CalendarType } from "@tutao/date"
import { Dialog } from "@tutao/gui-base"
import { tutanotaTypeRefs } from "@tutao/typerefs"
import { QuickAction } from "@tutao/main"
import { UpgradePromptType } from "@tutao/app-env"

export async function quickCalendarActions(
	router: Router,
	mailboxModel: MailboxModel,
	calendarModel: CalendarModel,
	logins: LoginController,
	createEventModel: (
		editMode: CalendarOperation,
		event: Partial<tutanotaTypeRefs.CalendarEvent>,
		mailboxDetail: MailboxDetail,
		mailboxProperties: tutanotaTypeRefs.MailboxProperties,
		responseTo: tutanotaTypeRefs.Mail | null,
	) => Promise<CalendarEventModel | null>,
): Promise<readonly QuickAction[]> {
	const newEventAction: QuickAction = {
		description: lang.getTranslationText("newEvent_action"),
		exec: async () => {
			const mailboxDetails = await mailboxModel.getUserMailboxDetails()
			const mailboxProperties = await mailboxModel.getMailboxProperties(mailboxDetails.mailboxGroupRoot)
			const eventModel = await createEventModel(CalendarOperation.Create, getEventWithDefaultTimes(), mailboxDetails, mailboxProperties, null)
			if (eventModel) {
				const eventEditor = new EventEditorDialog()
				await eventEditor.showNewCalendarEventEditDialog(eventModel)
			}
		},
	}

	const newCalendarAction: QuickAction = {
		description: lang.getTranslationText("addCalendar_action"),
		exec: () => {
			const userController = logins.getUserController()
			if (userController.isFreeAccount()) {
				showNotAvailableForFreeDialog(UpgradePromptType.MULTIPLE_CALENDARS)
			} else {
				showCreateEditCalendarDialog({
					calendarType: CalendarType.Private,
					titleTextId: "add_action",
					okAction: async (dialog: Dialog, properties: CalendarProperties) => {
						await calendarModel.createCalendar(properties.nameData.name, properties.color, properties.alarms, null)
						dialog.close()
					},
					okTextId: "save_action",
					calendarModel,
				})
			}
		},
	}

	const calendarTabAction: QuickAction = {
		description: lang.getTranslationText("calendar_label"),
		exec: () => router.routeTo(CALENDAR_PREFIX, {}),
	}

	return [calendarTabAction, newEventAction, newCalendarAction]
}
