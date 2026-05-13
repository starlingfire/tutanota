import { NativeInterfaceMain } from "./NativeInterfaceMain.js"
import { NativePushServiceApp } from "./NativePushServiceApp.js"
import { CommonNativeFacade } from "../../native-bridge/common/generatedipc/types/CommonNativeFacade.js"
import { CommonSystemFacade } from "../../native-bridge/common/generatedipc/types/CommonSystemFacade.js"
import { CommonSystemFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/CommonSystemFacadeSendDispatcher.js"
import { DesktopFacade } from "../../native-bridge/common/generatedipc/types/DesktopFacade.js"
import { DesktopSystemFacade } from "../../native-bridge/common/generatedipc/types/DesktopSystemFacade.js"
import { DesktopSystemFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/DesktopSystemFacadeSendDispatcher.js"
import { ExportFacade } from "../../native-bridge/common/generatedipc/types/ExportFacade.js"
import { ExportFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/ExportFacadeSendDispatcher.js"
import { ExternalCalendarFacade } from "../../native-bridge/common/generatedipc/types/ExternalCalendarFacade.js"
import { ExternalCalendarFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/ExternalCalendarFacadeSendDispatcher.js"
import { FileFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/FileFacadeSendDispatcher.js"
import { InterWindowEventFacade } from "../../native-bridge/common/generatedipc/types/InterWindowEventFacade.js"
import { InterWindowEventFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/InterWindowEventFacadeSendDispatcher.js"
import { MobileContactsFacade } from "../../native-bridge/common/generatedipc/types/MobileContactsFacade.js"
import { MobileContactsFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/MobileContactsFacadeSendDispatcher.js"
import { MobilePaymentsFacade } from "../../native-bridge/common/generatedipc/types/MobilePaymentsFacade.js"
import { MobilePaymentsFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/MobilePaymentsFacadeSendDispatcher.js"
import { MobileSystemFacade } from "../../native-bridge/common/generatedipc/types/MobileSystemFacade.js"
import { MobileSystemFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/MobileSystemFacadeSendDispatcher.js"
import { NativeCredentialsFacade } from "../../native-bridge/common/generatedipc/types/NativeCredentialsFacade.js"
import { NativeCredentialsFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/NativeCredentialsFacadeSendDispatcher.js"
import { NativeFileApp } from "../../native-bridge/common/FileApp.js"
import { NativeMailImportFacade } from "../../native-bridge/common/generatedipc/types/NativeMailImportFacade.js"
import { NativeMailImportFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/NativeMailImportFacadeSendDispatcher.js"
import { NativePushFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/NativePushFacadeSendDispatcher.js"
import { SearchTextInAppFacade } from "../../native-bridge/common/generatedipc/types/SearchTextInAppFacade.js"
import { SearchTextInAppFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/SearchTextInAppFacadeSendDispatcher.js"
import { SettingsFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/SettingsFacadeSendDispatcher.js"
import { ThemeFacade } from "../../native-bridge/common/generatedipc/types/ThemeFacade.js"
import { ThemeFacadeSendDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/ThemeFacadeSendDispatcher.js"
import { WebGlobalDispatcher } from "../../native-bridge/common/generatedipc/dispatchers/WebGlobalDispatcher.js"
import { isAdminClient, isBrowser, isDesktop, ProgrammingError } from "@tutao/app-env"
import { deviceConfig } from "../misc/DeviceConfig.js"
import { CalendarFacade } from "../api/worker/facades/lazy/CalendarFacade.js"
import { LoginController } from "../api/main/LoginController.js"
import { WebMobileFacade } from "./WebMobileFacade.js"
import { AppType } from "@tutao/app-env"
import { CryptoFacade } from "../../base/crypto/CryptoFacade"
import { EntityClient } from "../../network/EntityClient"

export type NativeInterfaces = {
	native: NativeInterfaceMain
	fileApp: NativeFileApp
	pushService: NativePushServiceApp
	mobileSystemFacade: MobileSystemFacade
	commonSystemFacade: CommonSystemFacade
	themeFacade: ThemeFacade
	mobileContactsFacade: MobileContactsFacade
	nativeCredentialsFacade: NativeCredentialsFacade
	mobilePaymentsFacade: MobilePaymentsFacade
	externalCalendarFacade: ExternalCalendarFacade
}

export type DesktopInterfaces = {
	searchTextFacade: SearchTextInAppFacade
	desktopSettingsFacade: SettingsFacadeSendDispatcher
	desktopSystemFacade: DesktopSystemFacade
	nativeMailImportFacade: NativeMailImportFacade
	interWindowEventSender: InterWindowEventFacadeSendDispatcher
	exportFacade: ExportFacade
}

/**
 * @returns NativeInterfaces
 * @throws ProgrammingError when you try to call this in the web browser
 */
export function createNativeInterfaces(
	mobileFacade: WebMobileFacade,
	desktopFacade: DesktopFacade,
	interWindowEventFacade: InterWindowEventFacade,
	commonNativeFacade: CommonNativeFacade,
	cryptoFacade: CryptoFacade,
	calendarFacade: CalendarFacade,
	entityClient: EntityClient,
	logins: LoginController,
	app: AppType,
): NativeInterfaces {
	if (isBrowser()) {
		throw new ProgrammingError("Tried to make native interfaces in non-native")
	}

	const dispatcher = new WebGlobalDispatcher(commonNativeFacade, desktopFacade, interWindowEventFacade, mobileFacade)
	const native = new NativeInterfaceMain(dispatcher)
	const nativePushFacadeSendDispatcher = new NativePushFacadeSendDispatcher(native)
	const pushService = new NativePushServiceApp(nativePushFacadeSendDispatcher, logins, cryptoFacade, entityClient, deviceConfig, calendarFacade, app)
	const fileApp = new NativeFileApp(new FileFacadeSendDispatcher(native), new ExportFacadeSendDispatcher(native))
	const commonSystemFacade = new CommonSystemFacadeSendDispatcher(native)
	const mobileSystemFacade = new MobileSystemFacadeSendDispatcher(native)
	const themeFacade = new ThemeFacadeSendDispatcher(native)
	const mobileContactsFacade = new MobileContactsFacadeSendDispatcher(native)
	const nativeCredentialsFacade = new NativeCredentialsFacadeSendDispatcher(native)
	const mobilePaymentsFacade = new MobilePaymentsFacadeSendDispatcher(native)
	const externalCalendarFacade = new ExternalCalendarFacadeSendDispatcher(native)

	return {
		native,
		fileApp,
		pushService,
		mobileSystemFacade,
		commonSystemFacade,
		themeFacade,
		mobileContactsFacade,
		nativeCredentialsFacade,
		mobilePaymentsFacade,
		externalCalendarFacade,
	}
}

export function createDesktopInterfaces(native: NativeInterfaceMain): DesktopInterfaces {
	if (!(isDesktop() || isAdminClient())) {
		throw new ProgrammingError("tried to create desktop interfaces in non-electron client")
	}
	return {
		searchTextFacade: new SearchTextInAppFacadeSendDispatcher(native),
		desktopSettingsFacade: new SettingsFacadeSendDispatcher(native),
		desktopSystemFacade: new DesktopSystemFacadeSendDispatcher(native),
		nativeMailImportFacade: new NativeMailImportFacadeSendDispatcher(native),
		interWindowEventSender: new InterWindowEventFacadeSendDispatcher(native),
		exportFacade: new ExportFacadeSendDispatcher(native),
	}
}
