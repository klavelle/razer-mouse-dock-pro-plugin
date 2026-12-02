# Razer Mouse Dock Pro + Basilisk V3 Pro — SignalRGB Plugin

**Community release candidate (v4.5.6)** · Windows / SignalRGB · **Unofficial**

Use SignalRGB to control the **Razer Mouse Dock Pro** and a wirelessly paired **original Razer Basilisk V3 Pro**, without keeping Razer Synapse running. In this configuration, the stock dock plugin can illuminate the dock without exposing the paired mouse's RGB separately; this custom plugin adds the paired mouse as a SignalRGB subdevice.

> **Hardware compatibility:** Fully tested only with the **original Basilisk V3 Pro connected wirelessly through Mouse Dock Pro** (USB `1532:00A4`). The **Basilisk V3 Pro 35K is NOT verified** with this plugin. Do not assume other Razer mice are supported simply because they pair with the dock. See [COMPATIBILITY.md](COMPATIBILITY.md).

## Features

- **Dock RGB:** eight individually addressable LEDs.
- **Original Basilisk V3 Pro RGB:** separate 13-LED subdevice with independent canvas placement.
- **Battery and charge reporting** through SignalRGB's battery integration.
- **DPI:** read live X/Y values, receive change notifications, read five onboard stages, repeatedly select a temporary/working stage.
- **Persistent DPI editor:** preview, two distinct confirmations, one save attempt per session, immediate dual-selector readback, read-only audit. **Advanced / potentially risky**; see below.
- **Scroll wheel:** Free-spin software commands and detection of physical wheel-mode button, Smart-Reel, scroll acceleration.
- **Dock USB identity:** Razer VID `0x1532`, PID `0x00A4`.
- **Experimental paired-device query:** raw read-only response; **does not automatically identify the wireless mouse**.
- **Wake/sleep handling:** backs off unsuccessful DPI reads and resumes after recovery.

## Installation (Windows)

1. Install SignalRGB and ensure the **Mouse Dock Pro** is plugged into USB and your **original Basilisk V3 Pro** is paired *through the dock*, not just through the mouse's standalone dongle.
2. **Exit SignalRGB completely.** Back up any installed `Razer_Mouse_Dock_Pro.js` file.
3. Copy the **prebuilt** [`Razer_Mouse_Dock_Pro.js`](Razer_Mouse_Dock_Pro.js) into `%USERPROFILE%\Documents\WhirlwindFX\Plugins\` (SignalRGB also provides an Open Plugins Folder action; use that if your folder differs).
4. Restart SignalRGB. Check that the dock and a separate Basilisk RGB subdevice appear. Select **Paired Mouse Lighting → Canvas** to enable mouse lighting; its default is **Off**.
5. Confirm that other Razer software is not competing for the device. This plugin does not perform or replace initial Razer wireless pairing.

**If the dock is missing or behaves differently**, first restore your backed-up plugin and restart SignalRGB. Do not leave multiple versions of the same VID/PID plugin installed simultaneously.

## First-run safe checks

- Verify dock RGB and mouse RGB separately.
- Check battery percentage and charging detection.
- Use `SHOW live mouse status (read only)` and `Read onboard DPI stages (safe)`.
- Press the mouse's physical DPI and Free-spin buttons; check the SignalRGB device log.
- Optionally select `SELECT working DPI stage (repeatable)` with a known stage. This changes the working selection, **not** the stored profile.
- Keep all **onboard save** unlocks **off** while evaluating a new device or firmware.

## Persistent DPI save — important

Onboard writes are **not recommended for other mouse models**. The persistent editor sends a device configuration command whose semantics were verified on **one original Basilisk V3 Pro** only. It may fail, modify settings unexpectedly, or behave differently with other firmware. The implementation requires a fresh preview and two opt-in confirmations, limits writes to one per plugin session, never blindly retries ambiguous acknowledgments, and checks both working and stored stage tables. A successful immediate readback **does not alone prove persistence**: physically power-cycle the mouse and run a read-only audit.

## Free-spin UI caveat

SignalRGB's settings dropdown is a **command**, not a live-bound toggle. A physical mouse-button press is detected and logged, but cannot be guaranteed to update a setting's selected UI value. Use `Read actual Free-spin state` to query the mouse.

## Source and build

The distributed `Razer_Mouse_Dock_Pro.js` is self-contained. The maintainable source lives in `Razer_Mouse_Dock_Pro.source.js`, with an **original, unbranded mouse illustration** in `assets/BasiliskV3Pro.png`. SignalRGB's subdevice-image API receives embedded image data; `build.py` injects the small image into the compiled plugin. No external PNG is needed for installation.

```shell
python build.py
node --check Razer_Mouse_Dock_Pro.js
```

The build is deterministic. Do **not** modify only the compiled JS and expect the change to survive another build.

## Compatibility and contributing

See [COMPATIBILITY.md](COMPATIBILITY.md), [CONTRIBUTING.md](CONTRIBUTING.md), and [CHANGELOG.md](CHANGELOG.md). Reports for the **35K** are welcome, starting with **read-only tests only**. Please redact full hardware paths, personal information and serials before sharing logs.

## Attribution, licensing and disclaimer

This is an **unofficial community project**, not endorsed by Razer or SignalRGB. The development source identifies its original publisher as **vermis**, draws on the SignalRGB `Razer_Modern_Mouse.js` code, and credits protocol research associated with **razerd**. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

**Publication checklist:** The prior mouse artwork has been replaced with a newly generated, unbranded illustration. The precise redistribution terms of inherited source code have **not yet been established**. A generic MIT license has **not** been added. Before publishing the repository as an open-source project or inviting redistribution, verify upstream permissions and asset rights, then select a license consistent with them. GitHub public visibility by itself does not grant reuse rights.

Use at your own risk. Wireless Razer HID behavior is undocumented here and may vary by firmware. No warranty is offered.

## Image provenance

The subdevice image `assets/BasiliskV3Pro.png` is a newly generated, unbranded generic gaming-mouse illustration created for this repository, rather than copied Razer promotional artwork or a SignalRGB asset. The image is not presented as an official likeness or licensed Razer product image. The maintainers may use and distribute this generated output subject to applicable OpenAI terms and law; **no third-party open-source license is asserted for it here**. The original source image is not included. The dock `ImageUrl()` still references a SignalRGB-hosted URL at runtime; that image is not bundled in the repository.

SignalRGB documents a URL `ImageUrl()` export for the *parent dock*, but the documented `setSubdeviceImage()` interface takes Base64 bytes for the *mouse subdevice*, so the build intentionally embeds the optimized unbranded PNG.
