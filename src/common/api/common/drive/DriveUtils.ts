import type { LoginController } from "../../main/LoginController"
import { FeatureType, isBrowser } from "@tutao/app-env"

export function isDriveEnabled(loginController: LoginController): boolean {
	return isBrowser() && loginController.isInternalUserLoggedIn() && loginController.isEnabled(FeatureType.DriveInternalBeta)
}
