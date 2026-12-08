# GeForce NOW TV Launcher

A standalone, full-screen TizenBrew launcher shell for Samsung Smart TVs.

## Current behavior

- Opens as its own installed TV app with a dedicated launcher screen.
- No browser address bar or browser redirect.
- Does not open `play.geforcenow.com`.
- No browser capability checklist or supported/not-supported diagnostic screen.
- TV remote OK/Enter activation and mouse click support.

## Important streaming limitation

This repository contains a launcher UI, not NVIDIA's proprietary GeForce NOW streaming client. Pressing **PLAY NOW** does not start a cloud gaming session; it explains that the official NVIDIA TV client is required. A standalone launcher cannot create NVIDIA's streaming protocol, DRM integration, hardware decoding, or service authorization by itself. Do not treat the launcher as proof that GeForce NOW streams on every TV.

Samsung documents TV web apps as installable `.wgt` packages. Samsung TV application support and media capabilities vary by model and year. Official references:
- https://developer.samsung.com/smarttv/develop/faq/application-testing.html
- https://developer.samsung.com/smarttv/develop/specifications/general-specifications.html

## Install through TizenBrew

1. Open TizenBrew on the TV.
2. Add the GitHub module: `MohammedRiyashB/GFNT`.
3. Install **GeForce NOW** and launch it.

## Files

- `package.json` — TizenBrew app manifest
- `app/index.html` — launcher interface
- `app/style.css` — full-screen TV styling
- `app/app.js` — remote controls and launch-shell interaction

## Disclaimer

This community launcher is not affiliated with NVIDIA or Samsung. GeForce NOW and related marks belong to their respective owners.
