import { sysTypeRefs } from "@tutao/typerefs"
import { WsConnectionState } from "./Constants.js"

export interface WebsocketConnectivityListener {
	updateWebSocketState(wsConnectionState: WsConnectionState): Promise<void>
	onLeaderStatusMessageReceived(leaderStatus: sysTypeRefs.WebsocketLeaderStatus): Promise<void>
}
