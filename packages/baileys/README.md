<h1><img alt="Baileys logo" src="https://raw.githubusercontent.com/WhiskeySockets/Baileys/refs/heads/master/Media/logo.png" height="75"/></h1>

# Jhonaley Baileys

Jhonaley Baileys is a TypeScript library for interacting with the WhatsApp Web API, branded by **Jhonaley Store** (jhonaleystore.id).

> **Fork attribution:** this is a fork of [WhiskeySockets/Baileys](https://github.com/WhiskeySockets/Baileys). All credit for the original library goes to its authors; this fork only adds Jhonaley branding and a console credit line. Licensed under MIT.

## Install

```json
{
  "dependencies": {
    "jhonaley-baileys": "github:danangvalentp/jhonaley-baileys"
  }
}
```

## Quick start

```ts
import makeWASocket, { useMultiFileAuthState } from 'jhonaley-baileys'

const { state, saveCreds } = await useMultiFileAuthState('baileys_auth_info')
const sock = makeWASocket({ auth: state })
sock.ev.on('creds.update', saveCreds)

// Login with a pairing code (custom code must be exactly 8 characters):
const code = await sock.requestPairingCode('6281234567890', 'JHONALEY')
console.log('Pairing code:', code)

// Send a message:
await sock.sendMessage('6281234567890@s.whatsapp.net', { text: 'Hello from Jhonaley Baileys!' })
```

Or log in by scanning the QR code printed on `connection.update` (`qr` event) instead of using a pairing code.

When the library loads, the console shows:

```text
baileys by jhonaleystore.id
Beli panel legal murah di @upgradeuser_bot jaminan anti mokad
```

> [!TIP]
> For the month of December, [Polymorfa](https://polymorfa.com/) is sponsoring the Baileys Advent!
>
> We will be shipping a minor or patch release every day till the new year. Learn more [here](https://baileys.wiki/migration/v7-1-0#the-baileys-advent)!


Baileys is a TypeScript library (with a Rust core) for interacting with the WhatsApp Web API.

Join the WhiskeySockets Discord community via the link: https://whiskey.so/discord

# Usage

You may refer to the https://baileys.wiki guide. It has an MCP for your agents at https://baileys.wiki/mcp.

To migrate to v7.0.x: https://baileys.wiki/migration/v7

To migrate to v7.1.x: https://baileys.wiki/migration/v7-1-0

For users who are under 7.0.1, **[upgrade](https://github.com/WhiskeySockets/Baileys/releases/tag/v7.0.2) immediately** as any version below 7.0.1 is vulnerable to multiple GHSAs. [View all advisories](https://github.com/WhiskeySockets/Baileys/security/advisories). 


# Sponsor

If you'd like to financially support this project, you can do so by supporting the current maintainer [here](https://purpshell.dev/sponsor).

# Disclaimer
> [!CAUTION]
> This project is not affiliated, associated, authorized, endorsed by, or in any way officially connected with WhatsApp or any of its subsidiaries or its affiliates.
> The official WhatsApp website can be found at whatsapp.com. "WhatsApp" as well as related names, marks, emblems and images are registered trademarks of their respective owners.
>
> The maintainers of Baileys do not in any way condone the use of this application in practices that violate the Terms of Service of WhatsApp. The maintainers of this application call upon the personal responsibility of its users to use this application in a fair way, as it is intended to be used.
> Use at your own discretion. Do not spam people with this. We discourage any stalkerware, bulk or automated messaging usage.

# License
Copyright (c) 2026 Rajeh Taher/WhiskeySockets

Licensed under the MIT License:
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Thus, the maintainers of the project can't be held liable for any potential misuse of this project.
