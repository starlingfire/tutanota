import { exposeRemote } from "./WorkerProxy.js"
import type { ExposedNativeInterface, NativeInterface } from "@tutao/native-bridge/common"

export function exposeNativeInterface(native: NativeInterface): ExposedNativeInterface {
	return exposeRemote((request) => native.invokeNative(request.requestType, request.args))
}
