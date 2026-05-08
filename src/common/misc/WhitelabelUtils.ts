import { assertMainOrNodeBoot } from "@tutao/app-env"
import { mapNullable } from "@tutao/utils"
import { sysTypeRefs } from "../../meta"
import { UnknownThemeCustomizations, WhitelabelCustomizations } from "../../ui/WhitelabelCustomizations"

assertMainOrNodeBoot()

/**
 * window.whitelabelCustomizations is defined when the user has logged in via a whitelabel domain. index.js is rewritten to have the definition
 * this happens at WhitelabelResourceRewriter.java
 */
export function getWhitelabelCustomizations(window: Window): WhitelabelCustomizations | null {
	// @ts-ignore
	return window.whitelabelCustomizations
}

export function getThemeCustomizations(whitelabelConfig: sysTypeRefs.WhitelabelConfig): UnknownThemeCustomizations {
	return JSON.parse(whitelabelConfig.jsonTheme, (k, v) => (k === "__proto__" ? undefined : v))
}
export function getWhitelabelRegistrationDomains(): string[] {
	return mapNullable(getWhitelabelCustomizations(window), (c) => c.registrationDomains) || []
}
