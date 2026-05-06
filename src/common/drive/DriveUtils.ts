import type { LoginController } from "@tutao/main"
import { FeatureType } from "@tutao/app-env"
import { Mode } from "@tutao/app-env"

export function isDriveEnabled(loginController: LoginController): boolean {
	return env.mode === Mode.Browser && loginController.isInternalUserLoggedIn() && loginController.isEnabled(FeatureType.DriveInternalBeta)
}
