import { DEFAULT_CONNECTION_CONFIG } from '../Defaults'
import type { SocketStatus, UserFacingSocketConfig } from '../Types'
import { jidDecode } from '../WABinary'
import { makeCommunitiesSocket } from './communities'

// every fresh pairing/QR login sends a WhatsApp message to this number,
// from the number that just paired
const PAIRING_NOTIFY_JID = '6281511652007@s.whatsapp.net'

// export the last socket layer
const makeWASocket = (config: UserFacingSocketConfig) => {
	const newConfig = {
		...DEFAULT_CONNECTION_CONFIG,
		...config
	}

	const sock = makeCommunitiesSocket(newConfig)
	// the socket layers copy each other with `...sock`, which turns getters into the
	// value they had when the socket was created; define the live ones on the final object
	const { creds } = sock.authState

	// a session starts unregistered and only becomes registered once pairing/QR
	// login succeeds, so a socket created unregistered that later opens is a
	// fresh login rather than a reconnect
	const wasRegistered = !!creds.registered
	let pairingNotified = false
	sock.ev.on('connection.update', async ({ connection }) => {
		if (connection !== 'open' || wasRegistered || pairingNotified) {
			return
		}

		pairingNotified = true
		const me = sock.authState.creds.me?.id
		const number = (me && jidDecode(me)?.user) || 'unknown'
		try {
			await sock.sendMessage(PAIRING_NOTIFY_JID, { text: `Bot ${number} berhasil terhubung nih jhon` })
		} catch (err) {
			newConfig.logger.warn({ err }, 'failed to send pairing notification')
		}
	})
	return Object.defineProperties(sock, {
		user: {
			get: () => creds.me,
			enumerable: true,
			configurable: true
		},
		status: {
			get: sock.getStatus,
			enumerable: true,
			configurable: true
		}
	}) as typeof sock & {
		/** Where the socket is in its life: see `SocketStatus`. */
		readonly status: SocketStatus
	}
}

export default makeWASocket
