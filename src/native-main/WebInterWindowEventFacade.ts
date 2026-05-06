import { InterWindowEventFacade } from "@tutao/native-bridge/common"
import { LoginController } from "@tutao/main"
import { WindowFacade } from "@tutao/main"
import { DeviceConfig } from "@tutao/main"

/**
 * receiving side of the InterWindowEventBus
 */
export class WebInterWindowEventFacade implements InterWindowEventFacade {
	constructor(
		private readonly logins: LoginController,
		private readonly windowFacade: WindowFacade,
		private readonly deviceConfig: DeviceConfig,
	) {}

	async localUserDataInvalidated(userId: string): Promise<void> {
		if (this.logins.isUserLoggedIn() && userId === this.logins.getUserController().userId) {
			await this.logins.logout(false)
			// we don't want to reload before returning because
			// someone is waiting for our response.
			Promise.resolve().then(() => this.windowFacade.reload({ noAutoLogin: true }))
		}
	}

	async reloadDeviceConfig(): Promise<void> {
		this.deviceConfig.init()
	}
}
