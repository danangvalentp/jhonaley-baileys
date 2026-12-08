# Jhonaley Baileys

Jhonaley Baileys is a TypeScript library for interacting with the WhatsApp Web API, branded by **Jhonaley Store** (jhonaleystore.id).

> **Fork attribution:** this is a fork of [WhiskeySockets/Baileys](https://github.com/WhiskeySockets/Baileys). All credit for the original library goes to its authors; this fork only restructures it into a single package and adds Jhonaley branding plus a console credit line. Licensed under MIT (see `LICENSE`).

## Install

Install straight from GitHub as a dependency — no npm publish needed:

```bash
npm install "github:danangvalentp/jhonaley-baileys"
```

Or add it to your `package.json` (keep the `@whiskeysockets/baileys` name so existing code and imports keep working):

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "github:danangvalentp/jhonaley-baileys"
  }
}
```

Installing builds the library automatically (`prepare` runs `npm run build`, producing `lib/`). Requires **Node.js ≥ 20**.

## Quick start

```js
const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys')

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('baileys_auth_info')
  const sock = makeWASocket({ auth: state })
  sock.ev.on('creds.update', saveCreds)

  // Pairing code (custom code must be exactly 8 characters)
  const code = await sock.requestPairingCode('6281234567890', 'JHONALEY')
  console.log('Pairing code:', code)

  sock.ev.on('connection.update', ({ connection }) => {
    if (connection === 'open') console.log('Connected!')
  })
}

start()
```

ESM import works the same way:

```js
import makeWASocket, { useMultiFileAuthState } from '@whiskeysockets/baileys'
```

Send a message once connected:

```js
await sock.sendMessage('6281234567890@s.whatsapp.net', { text: 'Halo dari Jhonaley Baileys!' })
```

See `Example/example.ts` for the full reference implementation (QR login, pairing code, message handling).

## Console credit

When the library loads, the console shows:

```text
baileys by jhonaleystore.id
Beli panel legal murah di @upgradeuser_bot jaminan anti mokad
```

## Develop

```bash
npm install     # installs dependencies and builds lib/
npm run build   # tsc build into lib/
npm test        # unit + integration tests
npm run lint    # tsc + eslint
```

## Layout

```
src/            # library source (Socket, Signal, Types, Utils, WABinary, WAUSync, …)
WAProto/        # compatibility entry point for legacy protobuf imports
Example/        # reference implementation
scripts/        # per-package automation (version bumps, API gate, …)
```

> **Note:** this repo used to be a pnpm monorepo. The legacy monorepo files (`packages/`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `patches/`) are still in the repository as dead weight and are not used by the single-package build. They are kept only for reference; the library now lives entirely at the repo root.
