import m, { Children, Component, Vnode } from "mithril"
import { LazyLoaded } from "@tutao/utils"
import { ParsedIcalFileContent, ReplyResult } from "@tutao/calendar-view"
import { mailLocator } from "@tutao/main"
import { CalendarEventsRepository } from "@tutao/date"
import { tutanotaTypeRefs } from "@tutao/typerefs"
import { CalendarAttendeeStatus } from "@tutao/app-env"
import { findAttendeeInAddresses } from "@tutao/common"
import { showProgressDialog } from "@tutao/main"
import { Dialog } from "@tutao/gui-base"
import { locator } from "@tutao/date-gui"
import type { EventBannerImpl, EventBannerImplAttrs } from "@tutao/date-gui"
import { EventBannerSkeleton } from "@tutao/main"
import { type IcsCalendarEvent } from "@tutao/date-gui"

export type EventBannerAttrs = {
	iCalContents: ParsedIcalFileContent
	mail: tutanotaTypeRefs.Mail
	recipient: string
	eventsRepository: CalendarEventsRepository
	groupColors: Map<Id, string>
	usesAmPmTimeFormat: boolean
}

/**
 * displayed above a mail that contains a calendar invite.
 * Its main function is to make it possible to inspect the event with the CalendarEventPopup, to quick respond
 * your attendance with Accept/Decline/Tentative while adding the event to your personal calendar
 */
export class EventBanner implements Component<EventBannerAttrs> {
	private impl: LazyLoaded<{
		EventBannerImpl: Class<EventBannerImpl>
	}> = new LazyLoaded(() => import("@tutao/date-gui").finally(() => m.redraw()))

	oninit() {
		this.impl.load()
	}

	view({ attrs }: Vnode<EventBannerAttrs>): Children {
		const { iCalContents } = attrs
		if (iCalContents == null || iCalContents.events.length === 0) {
			return null
		}

		if (this.impl.isLoaded()) {
			return m(this.impl.getLoaded().EventBannerImpl, {
				...attrs,
				iCalContents,
				sendResponse,
			} satisfies EventBannerImplAttrs)
		} else {
			return m(EventBannerSkeleton)
		}
	}
}

/** show a progress dialog while sending a response to the event's organizer and update the ui. will always send a reply, even if the status did not change. */
export function sendResponse(
	event: IcsCalendarEvent,
	recipient: string,
	status: CalendarAttendeeStatus,
	previousMail: tutanotaTypeRefs.Mail,
	comment?: string,
): Promise<boolean> {
	return showProgressDialog(
		"pleaseWait_msg",
		import("@tutao/calendar-view").then(async ({ getLatestEvent }) => {
			const latestEvent = await getLatestEvent(event)
			const ownAttendee = findAttendeeInAddresses(latestEvent.attendees, [recipient])
			const calendarInviteHandler = await locator.calendarInviteHandler()

			if (ownAttendee == null) {
				Dialog.message("attendeeNotFound_msg")
				return false
			}

			const mailboxDetails = await mailLocator.mailModel.getMailboxDetailsForMail(previousMail)
			if (mailboxDetails == null) return false

			const replyResult = await calendarInviteHandler.replyToEventInvitation(latestEvent, ownAttendee, status, previousMail, mailboxDetails, comment)
			if (replyResult === ReplyResult.ReplySent) {
				ownAttendee.status = status
			}
			m.redraw()
			return true
		}),
	)
}
