import { Router } from "../main/gui/ScopedRouter"
import { type MailboxDetail, MailboxModel } from "../main/mailFunctionality/MailboxModel"
import { lang } from "../main/misc/LanguageViewModel"
import { CalendarEventModel, CalendarOperation } from "../date-gui/calendar/gui/eventeditor-model/CalendarEventModel"
import { CALENDAR_PREFIX } from "../main/misc/RouteChange"
import { getEventWithDefaultTimes } from "../common/utils/CommonCalendarUtils"
import { EventEditorDialog } from "../date-gui/calendar/gui/eventeditor-view/CalendarEventEditDialog"
import { LoginController } from "../main/LoginController"
import { CalendarModel } from "../date-gui/calendar/model/CalendarModel"
import { showNotAvailableForFreeDialog } from "../main/misc/SubscriptionDialogs"
import { type CalendarProperties, showCreateEditCalendarDialog } from "../date-gui/calendar/gui/EditCalendarDialog"
import { CalendarType } from "../date/CalendarUtils"
import { Dialog } from "../gui-base/Dialog"
import { tutanotaTypeRefs } from "@tutao/typerefs"
import { QuickAction } from "../main/misc/quickactions/QuickActionsModel"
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
