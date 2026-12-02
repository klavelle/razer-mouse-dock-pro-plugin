# Contributing and hardware reports

Thanks for helping improve compatibility. **Do not conduct unverified onboard writes on a new mouse model.**

## Reporting problems

Include mouse model (original vs 35K matters), approximate firmware version if known, operating system, SignalRGB version, dock connection type, whether Synapse is running, the tested plugin version, steps to reproduce, and **redacted** device logs. Do not include serial numbers, raw HID path suffixes, account names, or unrelated device logs.

## Development workflow

- Edit `Razer_Mouse_Dock_Pro.source.js` and `assets/BasiliskV3Pro.png` rather than hand-editing embedded Base64.
- Run `python build.py`, `node --check Razer_Mouse_Dock_Pro.js`, and compare regenerated output.
- Do not change the dock's `VendorId`, `ProductId`, or HID endpoint matching without evidence.
- Guard unknown hardware paths and keep all persistent writes opt-in.
- Verify read-only behavior before any experimental temporary change; persistent changes require explicit consent from testers, fresh previews and power-cycle checks.
- Propose **per-model** LED and command profiles. Do not infer mouse model from the dock's PID.

## Release acceptance checklist

- Dock RGB output and 8 LED mapping verified.
- Mouse subdevice and 13 LED mapping verified (original V3 Pro).
- Battery and charging status verified.
- Repeated software and physical DPI changes verified; onboard stage table unchanged for temporary stage selection.
- Physical Free-spin transitions and software command/readback verified.
- Sleep/wake communication verified.
- No automatic persistent writes; safety unlocks OFF by default.
- No Razer/Synapse process conflict, no duplicate plugins.
- Verify asset rights and inherited code redistribution permissions before applying a license.
