// Jhonaley credit — printed once when the library is loaded
console.log('\x1b[36mbaileys by jhonaleystore.id\x1b[0m')
console.log('\x1b[33mBeli panel legal murah di @upgradeuser_bot jaminan anti mokad\x1b[0m')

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
