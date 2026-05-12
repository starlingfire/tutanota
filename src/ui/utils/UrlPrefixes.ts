export type UrlPrefixes = { prefix: string; prefixWithoutFile: string }
export function extractPathPrefixes(): Readonly<UrlPrefixes> {
	const prefix = location.pathname.endsWith("/") ? location.pathname.substring(0, location.pathname.length - 1) : location.pathname
	const prefixWithoutFile = prefix.includes(".") ? prefix.substring(0, prefix.lastIndexOf("/")) : prefix
	return Object.freeze({ prefix, prefixWithoutFile })
}
