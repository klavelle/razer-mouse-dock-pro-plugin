# Compatibility matrix

**Supported by this repository** means *tested with this exact SignalRGB plugin*, not merely compatible with Razer's charging dock.

| Mouse | Compatible with Razer Mouse Dock Pro | Tested with this plugin | Plugin support status |
| --- | --- | --- | --- |
| Razer Basilisk V3 Pro (**original**) | Yes | **Yes** | **Supported on tested setup** |
| Razer Basilisk V3 Pro **35K** | Yes | No | **Experimental candidate only** |
| Razer Cobra Pro | Yes | No | Unsupported / volunteers needed |
| Razer Cobra HyperSpeed | Yes | No | Unsupported / volunteers needed |
| Razer Naga V2 Pro | Yes | No | Unsupported / volunteers needed |
| Razer Naga V3 Pro | Yes | No | Unsupported / volunteers needed |

**Required USB dock ID:** `VID_1532&PID_00A4`. This identifies the **dock**, not the attached mouse.

## Why the 35K is not automatically supported

The original V3 Pro and V3 Pro 35K are different hardware revisions. They can share Razer command families, and independent Linux research demonstrates 35K RGB control *through this dock*; however, that does not guarantee identical HID replies, DPI commands, scroll wheel controls, charging flags, or LED maps.

The plugin currently advertises a hardcoded original V3 Pro subdevice with **13 LEDs**. Its paired-device diagnostic read `GET_PAIRED_DEVICES (00/BF)` produced `02 01 00 AB 00 FF FF ...` in an original V3 Pro test. We **do not** treat those bytes as a confirmed model identity. **Automatic mouse identification is not implemented.**

## Other transports

This plugin matches the Mouse Dock Pro. **Direct USB cable, Bluetooth, and standalone HyperSpeed dongles are outside its declared scope**, even if SignalRGB supports the mouse through another plugin.

## Safe 35K testing procedure

1. Back up your existing working SignalRGB plugin. Do not run Razer Synapse simultaneously.
2. With the 35K paired to the Mouse Dock Pro, inspect dock recognition and obtain **read-only** pairing, DPI, battery, and wheel readings.
3. Do **not** use the persistent DPI editor, persistent active-stage save, or unverified mouse-specific RGB writes during initial research.
4. Share sanitized logs and firmware/version details using the issue template. A distinct 35K model profile must be validated before the project claims support.

## References

- Razer Mouse Dock Pro compatibility: https://www.razer.com/gaming-mice-accessories/razer-mouse-dock-pro/RZ81-01990100-B3M1
- SignalRGB developer plugins: https://docs.signalrgb.com/developer/plugins/
- Independent 35K Linux dock control (not validation of this plugin): https://github.com/GregDuhamel/razerd
- SignalRGB community discussion of the dock's RF pairing limitations: https://forum.signalrgb.com/t/razer-basilisk-v3-pro-and-mouse-dock-pro/3437
