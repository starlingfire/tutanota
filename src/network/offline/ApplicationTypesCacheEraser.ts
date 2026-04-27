import { isApp, isDesktop } from "@tutao/app-env"
import { FileFacade } from "@tutao/native-bridge/common"

export const APPLICATION_TYPES_PATH: string = "server_type_models.json"
export const APPLICATION_TYPES_PATH_SDK: string = "server_type_models_sdk.json"
export class ApplicationTypesCacheEraser {
	constructor(private readonly fileFacade: FileFacade) {}
	async invalidateApplicationTypes() {
		if (isDesktop() || isApp()) {
			await this.fileFacade.deleteFromAppDir(APPLICATION_TYPES_PATH)
			await this.fileFacade.deleteFromAppDir(APPLICATION_TYPES_PATH_SDK)
		}
	}
}
