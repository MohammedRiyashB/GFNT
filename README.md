# GFN-TizenBrew

An experimental **TizenBrew application module** for Samsung Tizen TVs. It provides a TV-friendly launcher for NVIDIA GeForce NOW and a browser capability diagnostic page.

> **Important:** This project does not make an unsupported Tizen browser supported. Changing a user-agent string cannot add missing DRM, codecs, hardware video decoding, WebRTC behavior, or NVIDIA device certification. The launcher may still be rejected by GeForce NOW.

## Features

- TizenBrew `app` module manifest
- TV-friendly fullscreen-style launcher UI
- Remote-friendly focusable controls
- Checks for WebSocket, WebRTC, Media Source Extensions, H.264 indication, Gamepad API, Fullscreen, Fetch, and WebAssembly
- Opens NVIDIA's official GeForce NOW website on request

## Install through TizenBrew

1. Open TizenBrew on your Samsung TV.
2. Choose the option to add/install a GitHub module.
3. Enter this repository: `MohammedRiyashB/GFN-Tizenbrew`.
4. Install **GFN TizenBrew** and launch it.
5. Run **TV compatibility test** before trying the GeForce NOW link.

The exact menu labels can differ by TizenBrew version.

## Development

The module is a static web app. No build step is required.

- Entry page: `app/index.html`
- Styles: `app/style.css`
- Logic: `app/app.js`
- Manifest: `package.json`

## Compatibility notes

A positive API check is only an indication that an API exists. It does not prove that the TV has the codecs, DRM system, performance, browser engine behavior, controller mapping, or device support required for cloud gaming. NVIDIA's official service and supported-device rules still apply.

## Disclaimer

This community project is not affiliated with, endorsed by, or supported by NVIDIA or Samsung. GeForce NOW and related marks belong to their respective owners.

## License

MIT
