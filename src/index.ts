// Jhonaley credit — printed once when the library is loaded
const logo = [
	'\x1b[1m\x1b[38;2;0;255;255m ┏┓╻ ╻┏━┓┏┓╻┏━┓╻  ┏━╸╻ ╻\x1b[0m',
	'\x1b[1m\x1b[38;2;0;255;0m  ┃┣━┫┃ ┃┃┗┫┣━┫┃  ┣╸ ┗┳┛\x1b[0m',
	'\x1b[1m\x1b[38;2;255;255;0m┗━┛╹ ╹┗━┛╹ ╹╹ ╹┗━╸┗━╸ ╹\x1b[0m',
	'\x1b[1m\x1b[38;2;255;0;255m    ┏━┓╺┳╸┏━┓┏━┓┏━╸\x1b[0m',
	'\x1b[1m\x1b[38;2;255;0;0m     ┗━┓ ┃ ┃ ┃┣┳┛┣╸\x1b[0m',
	'\x1b[1m\x1b[38;2;0;255;255m    ┗━┛ ╹ ┗━┛╹┗╸┗━╸\x1b[0m',
]
for (const line of logo) {
	console.log(line)
}
console.log('\x1b[1;48;2;0;255;255m\x1b[30m baileys by jhonaleystore.id \x1b[0m')
console.log('\x1b[1;48;2;255;255;0m\x1b[30m Beli panel legal murah di @upgradeuser_bot jaminan anti mokad \x1b[0m')

import makeWASocket from './Socket/index'

export { proto } from 'protococktail'
export * from './Utils/index'
export * from './Types/index'
export * from './Defaults/index'
export * from './WABinary/index'
export * from './WAM/index'
export * from './WAUSync/index'

export type WASocket = ReturnType<typeof makeWASocket>
export { makeWASocket }
export default makeWASocket
