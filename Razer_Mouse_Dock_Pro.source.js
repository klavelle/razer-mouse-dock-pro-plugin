function GetReport(cmd_class, cmd_id, size) {
	const report = new Array(91).fill(0);

	report[0] = 0;

	// Status.
	report[1] = 0x00;

	// Transaction ID.
	report[2] = 0xFF;

	// Remaining packets.
	report[3] = 0x00;
	report[4] = 0x00;

	// Protocol type.
	report[5] = 0x00;

	// Data size.
	report[6] = size;

	// Command class.
	report[7] = cmd_class;

	// Command id.
	report[8] = cmd_id;

	//report[8-87] = data;

	//report[89] = crc;

	//report[89] = reserved;

	return report;
}


function CalculateCrc(report) {
	let iCrc = 0;

	for (let iIdx = 3; iIdx < 89; iIdx++) {
		iCrc ^= report[iIdx];
	}

	return iCrc;
}


export function Name() { return "Razer Mouse Dock Pro (RF v4.5.6 Status + Pairing Probe)"; }
export function VendorId() { return 0x1532; }
export function Documentation(){ return "troubleshooting/razer"; }
export function ProductId() { return 0x00a4; }
export function Publisher() { return "vermis (modified test based on razerd protocol)"; }
export function DefaultPosition(){return [50, 100];}
export function DefaultScale(){return 8.0;}
export function Type() { return "Hid"; }
export function DeviceType(){return "other";}
/* global
shutdownColor:readonly
LightingMode:readonly
forcedColor:readonly
MouseWirelessMode:readonly
MouseTestColor:readonly
MouseBatteryTest:readonly
MouseControlAction:readonly
MouseDpiStageTarget:readonly
MouseFreeSpinCommand:readonly
MouseSmartReel:readonly
MouseScrollAcceleration:readonly
MouseDpiChangeAlerts:readonly
MouseWheelChangeAlerts:readonly
MouseAutoIdentityProbe:readonly
MouseStageEditNumber:readonly
MouseStageEditDpi:readonly
MouseStageWriteUnlock:readonly
MousePersistentWriteConfirm:readonly
MouseStageUse1:readonly
MouseStageValue1:readonly
MouseStageUse2:readonly
MouseStageValue2:readonly
MouseStageUse3:readonly
MouseStageValue3:readonly
MouseStageUse4:readonly
MouseStageValue4:readonly
MouseStageUse5:readonly
MouseStageValue5:readonly
*/
export function ControllableParameters(){
	return [
		{"property":"shutdownColor", "group":"lighting", "label":"Shutdown Color", description: "This color is applied to the device when the System, or SignalRGB is shutting down", "min":"0", "max":"360", "type":"color", "default":"#000000"},
		{"property":"LightingMode", "group":"lighting", "label":"Lighting Mode", description: "Determines where the device's RGB comes from. Canvas will pull from the active Effect, while Forced will override it to a specific color", "type":"combobox", "values":["Canvas", "Forced"], "default":"Canvas"},
		{"property":"forcedColor", "group":"lighting", "label":"Forced Color", description: "The color used when 'Forced' Lighting Mode is enabled", "min":"0", "max":"360", "type":"color", "default":"#009bde"},
		{"property":"MouseWirelessMode", "group":"lighting", "label":"Paired Mouse Lighting", "description":"Basilisk V3 Pro layout is configured, not automatically mouse-model identified. Canvas samples the separate subdevice.", "type":"combobox", "values":["Off", "Static test", "Canvas"], "default":"Off"},
		{"property":"MouseTestColor", "group":"lighting", "label":"Mouse Test Color", "type":"color", "default":"#ff0000"},
		{"property":"MouseBatteryTest", "group":"mouse", "label":"Mouse Battery and Charging Reporting", "description":"Polls mouse battery and charging state through dock every 15 seconds. Verified on original V3 Pro.", "type":"boolean", "default":false},
        {"property":"MouseDpiChangeAlerts", "group":"mouse", "label":"DPI change SignalRGB alert", "description":"Shows the DPI stage and sensitivity inside SignalRGB when DPI changes. Native Windows toasts require a separate Windows-side helper.", "type":"boolean", "default":true},
        {"property":"MouseAutoIdentityProbe", "group":"mouse", "label":"Auto-probe paired mouse ID (read only)", "description":"Once after a healthy wireless connection, query the dock paired-device list. Experimental: log raw bytes only; do not relabel or remap the paired mouse without confirmed ID mapping.", "type":"boolean", "default":true},
        {"property":"MouseWheelChangeAlerts", "group":"mouse", "label":"Free-spin change notifications", "description":"Optional SignalRGB popup when the physical Free-spin button changes state. Live state is read from hardware, not the command selector.", "type":"boolean", "default":false},
        {"property":"MouseFreeSpinCommand", "group":"mouse", "label":"Free-spin command (NOT live status)", "description":"Choose Enable or Disable to issue a hardware command, or Read to log the actual wheel state. Set back to No action before repeating a command. Physical button presses are monitored separately; this selector is never claimed to reflect hardware status.", "type":"combobox", "values":["No action", "Enable Free-spin", "Disable Free-spin", "Read actual Free-spin state"], "default":"No action"},
        {"property":"MouseSmartReel", "group":"mouse", "label":"Smart-Reel (apply on change)", "description":"Change Smart-Reel immediately and verify device readback.", "type":"boolean", "default":false},
        {"property":"MouseScrollAcceleration", "group":"mouse", "label":"Scroll acceleration (apply on change)", "description":"Change scroll acceleration immediately and verify device readback.", "type":"boolean", "default":false},
        {"property":"MouseDpiStageTarget", "group":"mouse", "label":"Target active DPI stage", "description":"Choose 1–5; use SELECT working stage action to switch repeatedly without saving onboard.", "type":"number", "min":"1", "max":"5", "step":"1", "default":"3"},
        {"property":"MouseStageUse1", "group":"mouse", "label":"Edit Stage 1", "description":"OFF by default. Only checked stages are modified. All unchecked stages are read from the mouse immediately before the write.", "type":"boolean", "default":false},
        {"property":"MouseStageValue1", "group":"mouse", "label":"Stage 1 target DPI", "description":"Target only, NOT live readback. Used only when Edit Stage 1 in batch is enabled.", "type":"number", "min":"400", "max":"30000", "step":"100", "default":"400"},
        {"property":"MouseStageUse2", "group":"mouse", "label":"Edit Stage 2", "description":"OFF by default. Only checked stages are modified. All unchecked stages are read from the mouse immediately before the write.", "type":"boolean", "default":false},
        {"property":"MouseStageValue2", "group":"mouse", "label":"Stage 2 target DPI", "description":"Target only, NOT live readback. Used only when Edit Stage 2 in batch is enabled.", "type":"number", "min":"400", "max":"30000", "step":"100", "default":"800"},
        {"property":"MouseStageUse3", "group":"mouse", "label":"Edit Stage 3", "description":"OFF by default. Only checked stages are modified. All unchecked stages are read from the mouse immediately before the write.", "type":"boolean", "default":false},
        {"property":"MouseStageValue3", "group":"mouse", "label":"Stage 3 target DPI", "description":"Target only, NOT live readback. Used only when Edit Stage 3 in batch is enabled.", "type":"number", "min":"400", "max":"30000", "step":"100", "default":"1600"},
        {"property":"MouseStageUse4", "group":"mouse", "label":"Edit Stage 4", "description":"OFF by default. Only checked stages are modified. All unchecked stages are read from the mouse immediately before the write.", "type":"boolean", "default":false},
        {"property":"MouseStageValue4", "group":"mouse", "label":"Stage 4 target DPI", "description":"Target only, NOT live readback. Used only when Edit Stage 4 in batch is enabled.", "type":"number", "min":"400", "max":"30000", "step":"100", "default":"3200"},
        {"property":"MouseStageUse5", "group":"mouse", "label":"Edit Stage 5", "description":"OFF by default. Only checked stages are modified. All unchecked stages are read from the mouse immediately before the write.", "type":"boolean", "default":false},
        {"property":"MouseStageValue5", "group":"mouse", "label":"Stage 5 target DPI", "description":"Target only, NOT live readback. Used only when Edit Stage 5 in batch is enabled.", "type":"number", "min":"400", "max":"30000", "step":"100", "default":"6400"},
        {"property":"MouseStageWriteUnlock", "group":"mouse", "label":"Unlock one DPI save per session", "description":"Off by default. Allows one guarded onboard save per session. Never automatically retries a Busy/timeout write.", "type":"boolean", "default":false},
        {"property":"MousePersistentWriteConfirm", "group":"mouse", "label":"Confirm onboard DPI save (advanced)", "description":"Can change onboard storage. Requires a fresh read-only preview, separate write unlock, and a deliberate SAVE action. A successful immediate readback does not prove power-cycle persistence.", "type":"boolean", "default":false},
        {"property":"MouseControlAction", "group":"mouse", "label":"Mouse actions (v4.5.6)", "description":"Select stages and targets, PREVIEW, enable both confirmations, SAVE once, then physically power-cycle and AUDIT. Return to Idle between actions.", "type":"combobox", "values":["Idle (no writes)", "SHOW live mouse status (read only)", "PROBE paired-device identity (read only)", "SELECT working DPI stage (repeatable)", "PREVIEW preferred active stage save (read only)", "SAVE preferred active stage (EXPERIMENTAL)", "Read settings (safe)", "Read onboard DPI stages (safe)", "PREVIEW onboard DPI changes (read only)", "SAVE previewed DPI to onboard memory (EXPERIMENTAL)", "AUDIT saved DPI profile (read only)"], "default":"Idle (no writes)"},
	];
}

function hexToRgb(hex) {
	const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
	const colors = [];
	colors[0] = parseInt(result[1], 16);
	colors[1] = parseInt(result[2], 16);
	colors[2] = parseInt(result[3], 16);

	return colors;
}


const vLedNames = ["Bottom-Left", "Bottom", "Bottom-right", "Right", "Top-right", "Top", "Top-Left", "Left"];
const vLedPositions = [[0, 5], [3, 6], [5, 5], [5, 3], [5, 1], [3, 0], [0, 1], [0, 3]];


function EnableSoftwareControl() {
	const report = GetReport(0x0F, 0x03, 0x47);

	report[2] = 0x3F; // transaction id.

	report[11] = 0; // row index.

	report[13] = 15; // led count.

	report[89] = CalculateCrc(report);


	device.send_report(report, 91);
}


function ReturnToHardwareControl() {

}


function SelectDockEndpoint() {
    device.set_endpoint(0, 0x0002, 0x0001, 0x0000);
}

let scrollControlsReadyAt = 0;
export function Initialize() {
    scrollControlsReadyAt = Date.now() + 3000;
    dpiMonitorMode = "active";
    dpiReadFailures = 0;
    suppressNextDpiAlert = false;
    lastDpiPoll = 0;
    lastBatteryQuery = 0;
    liveCycleCapture = null;
    pendingVolatileStageEdit = null;
    stageWriteAttemptedThisSession = false;
    lastActiveStageAttemptAt = 0;
    preferredStagePreview = null;
    lastWheelPoll = 0;
    lastWheelHardware = null;
    pairedProbeDone = false;
    pairedProbeResult = "Not queried";
    pairedProbeStartAt = Date.now() + 20000;
    lastBatteryPercent = null;
    lastBatteryCharging = null;
    device.log("RF dock USB identity: SignalRGB matched VID=0x1532 PID=0x00A4 (Razer Mouse Dock Pro). Mouse is RF-paired behind the dock; parent USB ID does NOT identify mouse model.");
    // The mouse has its own movable canvas layout, but uses the dock USB HID transport.
    // The original, unbranded mouse illustration is in assets/BasiliskV3Pro.png.
    // The build embeds it because setSubdeviceImage expects Base64 image bytes.
    device.createSubdevice(BASILISK_V3_PRO_PROFILE.id);
    device.setSubdeviceName(BASILISK_V3_PRO_PROFILE.id, BASILISK_V3_PRO_PROFILE.name);
    device.setSubdeviceImage(BASILISK_V3_PRO_PROFILE.id, "__BASILISK_SUBDEVICE_IMAGE_BASE64__");
    device.setSubdeviceSize(BASILISK_V3_PRO_PROFILE.id, ...BASILISK_V3_PRO_PROFILE.canvasSize);
    device.setSubdeviceLeds(BASILISK_V3_PRO_PROFILE.id, mouseLedNames, mouseLedPositions);
    SelectDockEndpoint();
	const packet = [];
	packet[0] = 0x00;
	packet[1] = 0x00;
	packet[2] = 0x1F;
	packet[3] = 0x00;
	packet[4] = 0x00;
	packet[5] = 0x00;
	packet[6] = 0x06;
	packet[7] = 0x0F;
	packet[8] = 0x02;
	packet[9] = 0x00;
	packet[10] = 0x00;
	packet[11] = 0x08;
	packet[12] = 0x01;
	packet[13] = 0x01;

	packet[89] = CalculateCrc(packet);
	device.send_report(packet, 91);
}

function SendPacket(shutdown = false){
    SelectDockEndpoint();


	const packet = [];
	packet[0] = 0x00;
	packet[1] = 0x00;
	packet[2] = 0xFF;
	packet[3] = 0x00;
	packet[4] = 0x00;
	packet[5] = 0x00;
	packet[6] = 0x1D;
	packet[7] = 0x0F;
	packet[8] = 0x03;

	packet[11] = 0x00;

	packet[13] = 0x07;


	for(let iIdx = 0; iIdx < vLedPositions.length; iIdx++){

		const iPxX = vLedPositions[iIdx][0];
		const iPxY = vLedPositions[iIdx][1];
		var col;

		if(shutdown){
			col = hexToRgb(shutdownColor);
		}else if (LightingMode === "Forced") {
			col = hexToRgb(forcedColor);
		}else{
			col = device.color(iPxX, iPxY);
		}
		const iLedIdx = (iIdx*3) + 14;
		packet[iLedIdx] = col[0];
		packet[iLedIdx+1] = col[1];
		packet[iLedIdx+2] = col[2];
	}

	packet[89] = CalculateCrc(packet);

	device.send_report(packet, 91);
}


function Apply() {
	const packet = []; //new Array(91).fill(0);
	packet[0] = 0x00;
	packet[1] = 0x00;
	packet[2] = 0x3F;
	packet[3] = 0x00;
	packet[4] = 0x00;
	packet[5] = 0x00;
	packet[6] = 0x0C;
	packet[7] = 0x0F;
	packet[8] = 0x02;
	packet[11] = 0x08;

	packet[89] = CalculateCrc(packet);

	device.send_report(packet, 91);
	device.pause(1); // We need a pause here (between packets), otherwise the ornata can't keep up.

}


// RF transport confirmed by user on original Basilisk V3 Pro paired to Dock Pro.
// Experimental battery query format adapted from Razer_Modern_Mouse.js.
// Dock continues to use its original LED output; composite mouse canvas is 13 LEDs.
// Mouse-model profile (currently the ORIGINAL Basilisk V3 Pro, not the 35K).
// Other dock-compatible mice must be explicitly identified and validated before
// selecting a different model profile; never infer model from dock VID/PID alone.
const BASILISK_V3_PRO_PROFILE = {
    id: "BasiliskV3Pro",
    name: "Razer Basilisk V3 Pro (Wireless)",
    canvasSize: [6,7],
    ledNames: ["Logo", "Scrollwheel", "UnderLeft1", "UnderLeft2", "UnderLeft3", "UnderLeft4", "UnderLeft5", "UnderBottom", "UnderRight1", "UnderRight2", "UnderRight3", "UnderRight4", "UnderRight5"],
    ledPositions: [[3,4],[3,0],[0,1],[0,2],[0,3],[0,4],[1,5],[3,6],[4,4],[5,3],[5,2],[5,1],[5,0]]
};
const mouseLedNames = BASILISK_V3_PRO_PROFILE.ledNames;
const mouseLedPositions = BASILISK_V3_PRO_PROFILE.ledPositions;
// Dock is the parent canvas; Basilisk is a separate movable subdevice.
export function Size() { return [6,7]; }
export function LedNames() { return vLedNames; }
export function LedPositions() { return vLedPositions; }

let lastMouseColor = "";
let lastMouseMode = "Off";
let lastMouseFrame = 0;
let lastBatteryQuery = 0;
let batteryFailureLogged = false;
let consecutiveBatteryFailures = 0;
let batteryFeatureAdded = false;
let lastBatteryPercent = null;
let lastBatteryCharging = null;
let lastDpiPoll = 0;
let lastKnownDpiX = null;
let lastKnownDpiY = null;
let dpiReadFailures = 0;
let dpiMonitorMode = "active";
let monitorStateChangedAt = 0;
let suppressNextDpiAlert = false;
const DPI_ACTIVE_INTERVAL = 1000;
const DPI_BACKOFF_INTERVAL = 15000;
const DPI_FAILURES_FOR_BACKOFF = 6;
const BATTERY_ACTIVE_INTERVAL = 15000;
const BATTERY_BACKOFF_INTERVAL = 45000;
let dpiStageAlertId = null;
let dpiStageAlertUntil = 0;
let dpiStagesLoaded = false;
let lastStageReadAttempt = 0;
function ClearDpiStageAlert() {
    if (dpiStageAlertId !== null) {
        try { device.denotify(dpiStageAlertId); } catch (_) {}
        dpiStageAlertId = null;
    }
}
function AnnounceDpiChange(x, y) {
    // The mouse's onboard DPI button changes the setting; plugin only observes it.
    if (!MouseDpiChangeAlerts) return;
    let stageText = "Stage unknown";
    if (lastStageSnapshot && lastStageSnapshot.stages) {
        const i = lastStageSnapshot.stages.findIndex(s => s[0] === x && s[1] === y);
        if (i >= 0) stageText = "Stage " + (i + 1) + " / " + lastStageSnapshot.count;
    }
    ClearDpiStageAlert();
    try {
        dpiStageAlertId = device.notify("Basilisk DPI: " + x + (x === y ? "" : "/" + y), stageText, 0);
        dpiStageAlertUntil = Date.now() + 2500;
    } catch (e) {
        // Alerts are optional; never disrupt USB/RGB/charging if unavailable.
        device.log("RF DPI alert unavailable: " + String(e));
    }
}
export function onMouseDpiChangeAlertsChanged() {
    if (!MouseDpiChangeAlerts) ClearDpiStageAlert();
}


function mouseColorAt(i, mode) {
    if (mode === "Static test") return hexToRgb(MouseTestColor);
    const p = mouseLedPositions[i];
    return device.subdeviceColor("BasiliskV3Pro", p[0], p[1]);
}
function SendMouseWireless(mode) {
    SelectDockEndpoint();
    const report = new Array(91).fill(0);
    report[2]=0x1F;
    report[6]=0x2C;
    report[7]=0x0F;
    report[8]=0x03;
    report[13]=0x0C;
    for (let i=0;i<13;i++) {
        const rgb=mouseColorAt(i,mode), offset=14+3*i;
        report[offset]=rgb[0]; report[offset+1]=rgb[1]; report[offset+2]=rgb[2];
    }
    report[89]=CalculateCrc(report);
    device.send_report(report,91);
}
// Minimal read-only requests only. No device mode, DPI, profile or firmware writes.
function QueryMouseBattery(cmd) {
    SelectDockEndpoint();
    const report=new Array(91).fill(0);
    report[2]=0x1F; report[6]=0x02; report[7]=0x07; report[8]=cmd;
    report[89]=CalculateCrc(report);
    device.send_report(report,91);
    device.pause(10);
    // Modern Mouse uses this same feature-report API; response offset is shifted by report ID.
    const result=device.get_report([0x00,0x00,0x1F],91);
    if (!result || result.length < 12 || result[1] !== 0x02) return null;
    return result[10]; // Razer_Modern_Mouse.js: sliced returnPacket[9]
}
function PollMouseBattery() {
    if (Date.now()-lastBatteryQuery<(dpiMonitorMode === "backoff" ? BATTERY_BACKOFF_INTERVAL : BATTERY_ACTIVE_INTERVAL)) return;
    lastBatteryQuery=Date.now();
    try {
        const charge=QueryMouseBattery(0x84);
        const level=QueryMouseBattery(0x80);
        if (level !== null && level>=0 && level<=255) {
            const percent=Math.floor(level*100/255);
            if (!batteryFeatureAdded) { device.addFeature("battery"); batteryFeatureAdded = true; }
            lastBatteryPercent = percent;
            lastBatteryCharging = charge === 0 || charge === 1 ? charge : null;
            battery.setBatteryLevel(percent);
            if (charge===0 || charge===1) battery.setBatteryState(charge+1);
            // Battery level and charging state go to SignalRGB's native battery feature.
            // Its Battery Settings page owns the low-battery notification threshold.
            // Do not create a second, potentially conflicting plugin threshold.
            if (batteryFailureLogged && dpiMonitorMode !== "backoff")
                device.log("RF battery reporting recovered.");
            consecutiveBatteryFailures = 0;
            batteryFailureLogged = false;
        } else {
            consecutiveBatteryFailures++;
            if (consecutiveBatteryFailures >= 5 && !batteryFailureLogged && dpiMonitorMode !== "backoff") {
                device.log("RF battery monitoring: five consecutive query failures; keeping last valid tray reading.");
                batteryFailureLogged = true;
            }
        }
    } catch (err) {
        consecutiveBatteryFailures++;
        if (consecutiveBatteryFailures >= 5 && !batteryFailureLogged && dpiMonitorMode !== "backoff") {
            device.log("RF battery monitoring: repeated query errors; keeping last valid tray reading.");
            batteryFailureLogged = true;
        }
    }
}
export function onMouseWirelessModeChanged(){ lastMouseColor=""; lastMouseMode="Off"; lastMouseFrame=0; }
export function onMouseTestColorChanged(){ lastMouseColor=""; }
// RF command transport: preserve the previously verified mouse/dock behavior.
// Stage editing uses a separate guarded path; ordinary RGB/scroll transport unchanged.
function MouseConfigCommand(commandClass, commandId, payload, quiet = false, requestSize = null) {
    SelectDockEndpoint();
    const data = payload || [];
    if (data.length > 75) { device.log("RF config refused oversized payload"); return null; }
    const report = new Array(91).fill(0);
    report[2] = 0x1F;
    report[6] = requestSize === null ? data.length : requestSize;
    report[7] = commandClass;
    report[8] = commandId;
    for (let i = 0; i < data.length; i++) report[9+i] = data[i];
    report[89] = CalculateCrc(report);
    try {
        device.send_report(report, 91);
        device.pause(10);
        const response = device.get_report([0x00, 0x00, 0x1F], 91);
        if (!response || response.length < 14) {
            if (!quiet) device.log("RF config: no usable response for " + commandClass.toString(16) + "/" + commandId.toString(16));
            return null;
        }
        if (response[1] !== 0x02) {
            if (!quiet) device.log("RF config: device status " + response[1] + " for " + commandClass.toString(16) + "/" + commandId.toString(16));
            return null;
        }
        return response;
    } catch (e) {
        if (!quiet) device.log("RF config error: " + String(e));
        return null;
    }
}
// Read-only monitoring: physical DPI-cycle button remains under onboard mouse control.
// A single query is used per interval; transient RF/busy results are ignored.
function PollMouseDpi() {
    const now = Date.now();
    const period = dpiMonitorMode === "backoff" ? DPI_BACKOFF_INTERVAL : DPI_ACTIVE_INTERVAL;
    if (now - lastDpiPoll < period) return;
    lastDpiPoll = now;
    const response = MouseConfigCommand(0x04, 0x85, [0x00], true);
    let x = null, y = null;
    if (response) {
        x = response[10] * 256 + response[11];
        y = response[12] * 256 + response[13];
    }
    // Validate actual DPI bytes before treating a transport success as recovery.
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 100 || x > 30000 || y < 100 || y > 30000) {
        dpiReadFailures++;
        if (dpiReadFailures >= DPI_FAILURES_FOR_BACKOFF && dpiMonitorMode !== "backoff") {
            dpiMonitorMode = "backoff";
            monitorStateChangedAt = now;
            suppressNextDpiAlert = true;
            if (liveCycleCapture && !liveCycleCapture.complete) {
                liveCycleCapture.complete = true;
                device.log("RF live cycle: interrupted by loss of mouse communication; verification inconclusive. Do not repeat the write in this session.");
            }
            device.log("RF mouse not responding to DPI reads; switching to 15-second retry (sleep/disconnect possible).");
        }
        return;
    }
    if (dpiMonitorMode === "backoff") {
        dpiMonitorMode = "active";
        monitorStateChangedAt = now;
        suppressNextDpiAlert = true;
        device.log("RF mouse DPI communication restored; resuming 1-second polling.");
    }
    dpiReadFailures = 0;
    if (x !== lastKnownDpiX || y !== lastKnownDpiY) {
        const wasKnown = lastKnownDpiX !== null;
        lastKnownDpiX = x;
        lastKnownDpiY = y;
        ObserveLiveCycleDpi(x,y);
        device.log("RF DPI changed/read: " + x + " X / " + y + " Y");
        // A change discovered after hours of sleep is not necessarily a fresh button press.
        if (wasKnown && !suppressNextDpiAlert) AnnounceDpiChange(x, y);
    }
    suppressNextDpiAlert = false;
}

// Verified scroll writes. Free-spin is a command-only control, NOT a live-state toggle.
// SignalRGB provides no documented method to push hardware reads into user controls.
function ApplyScrollSetting(name, cmdSet, cmdGet, desired) {
    if (Date.now() < scrollControlsReadyAt) {
        device.log("RF " + name + ": startup safeguard; toggle again once initialization completes.");
        return;
    }
    const target = desired ? 1 : 0;
    let reply = null;
    for (let attempt = 0; attempt < 3; attempt++) {
        reply = MouseConfigCommand(0x02, cmdSet, [0x01, target], true);
        if (reply) break;
        device.pause(40);
    }
    if (!reply) {
        device.log("RF " + name + ": command not acknowledged; no setting change confirmed.");
        return;
    }
    device.pause(30);
    let readback = null;
    for (let attempt = 0; attempt < 3; attempt++) {
        readback = MouseConfigCommand(0x02, cmdGet, [], true);
        if (readback && (readback[10] === 0 || readback[10] === 1)) break;
        readback = null;
        device.pause(40);
    }
    if (!readback) {
        device.log("RF " + name + ": write acknowledged, readback unavailable; physical behavior unverified.");
    } else {
        device.log("RF " + name + ": requested=" + target + ", readback=" + readback[10] +
            (readback[10] === target ? " (MATCH)" : " (MISMATCH)"));
        if (name === "Free-spin") { lastWheelHardware = readback[10]; lastWheelPoll = Date.now(); device.log("RF Free-spin hardware: " + (readback[10] ? "ON" : "OFF") + " (verified after software command)"); }
    }
}
export function onMouseFreeSpinCommandChanged() {
    const action = String(MouseFreeSpinCommand);
    if (action === "No action") return;
    if (action === "Read actual Free-spin state") { PollWheelHardware(true); return; }
    if (action === "Enable Free-spin") ApplyScrollSetting("Free-spin", 0x14, 0x94, true);
    else if (action === "Disable Free-spin") ApplyScrollSetting("Free-spin", 0x14, 0x94, false);
}
export function onMouseSmartReelChanged() {
    ApplyScrollSetting("Smart-Reel", 0x17, 0x97, MouseSmartReel);
}
export function onMouseScrollAccelerationChanged() {
    ApplyScrollSetting("Scroll acceleration", 0x16, 0x96, MouseScrollAcceleration);
}

// Read-only hardware wheel-mode monitor. Does not force software preference onto mouse.
let lastWheelPoll = 0;
let lastWheelHardware = null;
let wheelAlertId = null;
let wheelAlertUntil = 0;
let pairedProbeDone = false;
let pairedProbeResult = "Not queried";
let pairedProbeStartAt = 0;
function PollWheelHardware(force = false) {
    const now=Date.now();
    if (!force && (now < scrollControlsReadyAt || dpiMonitorMode !== "active" || now-lastWheelPoll<3000)) return;
    lastWheelPoll=now;
    const reply=MouseConfigCommand(0x02,0x94,[],true);
    if (!reply || (reply[10]!==0 && reply[10]!==1)) { if (force) device.log('RF Free-spin hardware: read unavailable'); return; }
    const physical=reply[10];
    const changed = lastWheelHardware !== null && lastWheelHardware !== physical;
    if (changed && MouseWheelChangeAlerts) AnnounceWheelChange(physical);
    if (force || lastWheelHardware!==physical) {
        device.log('RF Free-spin hardware: '+(physical?'ON':'OFF')+(force?' (manual read)':' (hardware change detected)'));
    }
    lastWheelHardware=physical;
}

// SignalRGB provides device.notify for live in-app messages; there is no documented
// hardware-driven read-only control binding. Notifications are opt-in to avoid spam.
function AnnounceWheelChange(enabled) {
    if (wheelAlertId !== null) { try { device.denotify(wheelAlertId); } catch (_) {} wheelAlertId = null; }
    try {
        wheelAlertId = device.notify("Basilisk Free-spin: " + (enabled ? "ON" : "OFF"), "Physical wheel button", 0);
        wheelAlertUntil = Date.now() + 2500;
    } catch (err) { device.log('RF Free-spin notification unavailable: ' + String(err)); }
}
export function onMouseWheelChangeAlertsChanged() {
    if (!MouseWheelChangeAlerts && wheelAlertId !== null) { try { device.denotify(wheelAlertId); } catch (_) {} wheelAlertId = null; }
}
// This export is documented by SignalRGB as a device-page message. The host may
// evaluate it only at load time, so the manual action and notifications remain
// the reliable ways to see a fresh status in the UI.
export function DeviceMessage() {
    const dpi = lastKnownDpiX === null ? "DPI awaiting read" : (lastKnownDpiX + (lastKnownDpiY !== lastKnownDpiX ? "/" + lastKnownDpiY : "") + " DPI");
    const wheel = lastWheelHardware === null ? "Free-spin unknown" : "Free-spin " + (lastWheelHardware ? "ON" : "OFF");
    return ["Mouse Dock Pro + paired mouse (" + dpi + "; " + wheel + ")", "Model is configured as original Basilisk V3 Pro; wireless identity is not proven. Run SHOW live mouse status for current readings."];
}
function ShowLiveMouseStatus() {
    // Fresh read-only samples; do not use stale toggle or target stage as state.
    const dpi = MouseConfigCommand(0x04,0x85,[0x00],true);
    const wheel = MouseConfigCommand(0x02,0x94,[],true);
    const working = ReadMouseStages(false,0);
    const stored = ReadMouseStages(false,1);
    let actualDpi = 'unavailable';
    if (dpi) {
        const x = dpi[10]*256+dpi[11], y = dpi[12]*256+dpi[13];
        if (x >= 100 && x <= 30000 && y >= 100 && y <= 30000) { actualDpi=x+'/'+y; lastKnownDpiX=x; lastKnownDpiY=y; }
    }
    const actualWheel = wheel && (wheel[10]===0||wheel[10]===1) ? (wheel[10]?'ON':'OFF') : 'unavailable';
    if (actualWheel !== 'unavailable') { lastWheelHardware=wheel[10]; lastWheelPoll=Date.now(); }
    const workingStage = working ? working.active : '?';
    const storedStage = stored ? stored.active : '?';
    const batt = lastBatteryPercent === null ? 'not sampled' : (lastBatteryPercent + '% ' + (lastBatteryCharging===1?'charging':lastBatteryCharging===0?'not charging':'charge unknown'));
    device.log('RF LIVE STATUS: dock=1532:00A4; model=Basilisk V3 Pro CONFIGURED (not RF-identified); live DPI='+actualDpi+'; working stage='+workingStage+'; stored stage='+storedStage+'; Free-spin='+actualWheel+'; last battery='+batt+'; paired list='+pairedProbeResult);
}
// Experimental: read-only class 00/BF is documented as GET_PAIRED_DEVICES.
// Response layout varies by firmware. Never infer a model from unverified bytes,
// never issue 00/41 pairing or 00/42 unpair, and never auto-switch LED profiles.
function ProbePairedMouseIdentity() {
    if (pairedProbeDone) { device.log('RF pairing probe: already attempted once this session; '+pairedProbeResult); return; }
    if (dpiMonitorMode !== 'active' || dpiReadFailures !== 0) { device.log('RF pairing probe: mouse communication not healthy; no query issued.'); return; }
    pairedProbeDone = true;
    const response = MouseConfigCommand(0x00,0xBF,[],true,31);
    if (!response || response.length < 40) {
        pairedProbeResult='No valid reply (identity unknown)';
        device.log('RF pairing probe: read-only GET_PAIRED_DEVICES (00/BF) did not return a valid response; paired mouse identity UNKNOWN. No SET commands.');
        return;
    }
    // Packet offsets 9..39 are raw payload, not a verified PID mapping.
    const bytes = Array.from(response).slice(9,40).map(v => Number(v).toString(16).padStart(2,'0')).join(' ');
    pairedProbeResult='raw response captured (model not established)';
    device.log('RF pairing probe: read-only GET_PAIRED_DEVICES (00/BF) raw payload='+bytes+'; DO NOT interpret this as a confirmed USB product ID. Model remains configured Basilisk V3 Pro until protocol verified.');
}

function ReadMouseSettingsOnce() {
    // Replies include report ID at index 0; Razer_Modern_Mouse slices that byte.
    const queries = [
        ["Current DPI",0x04,0x85,[0x00]],
        ["Free-spin",0x02,0x94,[]],
        ["Scroll acceleration",0x02,0x96,[]],
        ["Smart-Reel",0x02,0x97,[]],
        ["Idle timeout",0x07,0x83,[]],
        ["Low-power threshold",0x07,0x81,[]],
        ["Standard polling",0x00,0x85,[]]
    ];
    for (const [name, cls, cmd, payload] of queries) {
        const result = MouseConfigCommand(cls,cmd,payload);
        if (!result) continue;
        if (name === "Current DPI") {
            const x = result[10]*256+result[11], y=result[12]*256+result[13];
            device.log("RF " + name + ": " + x + " X / " + y + " Y");
        } else if (name === "Idle timeout") {
            device.log("RF idle timeout: " + ((result[9]*256+result[10])/60) + " minutes");
        } else if (name === "Low-power threshold") {
            device.log("RF low-power threshold: " + Math.ceil(result[9]*100/255) + "%");
        } else if (name === "Standard polling") {
            device.log("RF polling divisor: " + result[9] + " (0 may indicate higher-rate mode)");
        } else {
            device.log("RF " + name + ": " + result[10]);
        }
    }
}
// Razer_Modern_Mouse.js getDeviceDPIStages sends [0x26, 0x04, 0x86, 0x01].
// 0x26 is the requested report size (38), NOT the payload length (1).
// Our earlier implementation mistakenly set report[6] to 1 and got a Busy status.
let lastStageSnapshot = null;
// Observed live DPI cycle is deliberately separate from the stored-stage readback.
// We cannot learn a hardware stage number from DPI alone unless the cycle sequence
// has been observed; these observations never change the device configuration.
let liveCycleCapture = null;
let pendingVolatileStageEdit = null;
function StartLiveCycleCapture(reason) {
    liveCycleCapture = {started: Date.now(), reason, samples: [], complete: false};
    device.log("RF live cycle: capture started (" + reason + "). Press the physical DPI button " +
        "slowly through all stages and back to the starting DPI. Do not issue other mouse commands during capture.");
    // The current DPI is a starting point, not a new physical button event.
    if (lastKnownDpiX !== null && lastKnownDpiY !== null) {
        liveCycleCapture.samples.push([lastKnownDpiX,lastKnownDpiY]);
        device.log("RF live cycle: starting DPI " + lastKnownDpiX + "/" + lastKnownDpiY);
    }
}
// Compare a completed physical cycle against the full expected stage sequence.
// This checks observed live values only; it does NOT establish persistence to flash.
function EvaluateVolatileStageCycle(cap) {
    const p = pendingVolatileStageEdit;
    if (!p || !p.beforeStages || !p.beforeStages.length) return;
    const observed = cap.samples;
    const original = p.beforeStages;
    const expected = p.expectedStages ? p.expectedStages : original.map((stage, i) => i === p.selected - 1 ? [p.desired,p.desired] : stage);
    const equal = (a,b) => a[0] === b[0] && a[1] === b[1];
    // We do not know which stage the cycle began on; allow any cyclic rotation,
    // but require every stage, the correct order and the return to start.
    const matchesRotation = (sequence, target) => {
        if (sequence.length !== target.length) return false;
        for (let shift=0; shift<target.length; shift++) {
            let matches=true;
            for (let i=0; i<target.length; i++) {
                if (!equal(sequence[i],target[(i+shift)%target.length])) { matches=false; break; }
            }
            if (matches) return true;
        }
        return false;
    };
    const sequenceText = observed.map(v=>v.join('/')).join(' -> ');
    if (matchesRotation(observed,expected) && !matchesRotation(observed,original)) {
        device.log('RF stage edit: VERIFIED LIVE ' + (p.summary || ('stage ' + p.selected + '=' + p.desired + '/' + p.desired)) +
            '; all ' + expected.length + ' stages observed in order. ' +
            'Volatile behavior confirmed, onboard persistence NOT verified. Sequence=' + sequenceText);
    } else if (matchesRotation(observed,original) && !matchesRotation(observed,expected)) {
        device.log('RF stage edit: UNCHANGED LIVE; full physical cycle matches the original ' +
            'stage table. Write did not produce the requested observable live table. Sequence=' + sequenceText);
    } else if (matchesRotation(observed,original) && matchesRotation(observed,expected)) {
        device.log('RF stage edit: AMBIGUOUS LIVE; requested and original sequences are indistinguishable. Sequence=' + sequenceText);
    } else {
        device.log('RF stage edit: INCONCLUSIVE LIVE; cycle did not match the original or requested ' +
            'full stage sequence. No additional write permitted. Sequence=' + sequenceText);
    }
    // The one-shot pending evaluation is complete. Do not allow another write this session.
    pendingVolatileStageEdit = null;
}
function ObserveLiveCycleDpi(x,y) {
    if (!liveCycleCapture || liveCycleCapture.complete) return;
    const cap = liveCycleCapture;
    const prev = cap.samples[cap.samples.length - 1];
    if (prev && prev[0] === x && prev[1] === y) return;
    if (cap.samples.length >= 2 && x === cap.samples[0][0] && y === cap.samples[0][1]) {
        cap.complete = true;
        device.log('RF live cycle: COMPLETE; observed sequence=' +
            cap.samples.map(v => v.join('/')).join(' -> ') + ' -> ' + x + '/' + y +
            '. Values observed by 1-second polling; fast button presses may be missed.');
        EvaluateVolatileStageCycle(cap);
        return;
    }
    if (cap.samples.length >= 12) {
        cap.complete = true;
        device.log('RF live cycle: capture limit reached without a complete cycle. ' +
            'No verification possible; try slower physical button presses in a new capture.');
        return;
    }
    cap.samples.push([x,y]);
    device.log('RF live cycle: observed ' + x + '/' + y +
        ' (' + cap.samples.length + ' distinct observations including start).');
}
function ShowLiveCycleCapture() {
    if (!liveCycleCapture) {
        device.log("RF live cycle: no capture started yet.");
        return;
    }
    device.log("RF live cycle: " + (liveCycleCapture.complete ? "complete" : "in progress") +
        "; values=" + liveCycleCapture.samples.map(v => v.join("/")).join(" -> ") +
        "; reason=" + liveCycleCapture.reason + ".");
    if (pendingVolatileStageEdit) {
        device.log("RF stage edit: temporary target=" + (pendingVolatileStageEdit.summary || ("stage=" + pendingVolatileStageEdit.selected + ", requested=" + pendingVolatileStageEdit.desired)) +
          ", stored-stage readback is a DIFFERENT measurement; no automatic flash write occurs.");
    }
}

function ReadMouseStages(log = true, storageSelector = 1) {
    let res = null;
    let lastStatus = null;
    // This is read-only. Limited retries mirror the bundled mouse plugin, which
    // retries Busy responses up to five times. No automatic write follows.
    for (let attempt = 1; attempt <= 5; attempt++) {
        SelectDockEndpoint();
        const report = new Array(91).fill(0);
        report[2] = 0x1F;
        report[6] = 0x26; // Crucial: DPI stage response size is 38 bytes.
        report[7] = 0x04;
        report[8] = 0x86;
        report[9] = storageSelector; // GET stage table selector; 1 previously verified. 0 is experimental READ ONLY.
        report[89] = CalculateCrc(report);
        try {
            device.send_report(report, 91);
            device.pause(15);
            const reply = device.get_report([0x00,0x00,0x1F], 91);
            if (reply && reply.length > 1) {
                lastStatus = reply[1]; // Report ID at index 0, status at 1.
                if (lastStatus === 0x02 && reply.length >= 47) {
                    res = reply;
                    break;
                }
            }
        } catch (err) {
            if (log) device.log("RF stage read: HID error: " + String(err));
            return null;
        }
        if (attempt < 5) device.pause(25);
    }
    if (!res) {
        if (log) device.log("RF stage read: no valid response after 5 attempts; last status=" +
            (lastStatus === null ? "none" : lastStatus) + " (1=busy, 2=success, 5=unsupported)");
        return null;
    }
    // The bundled mouse implementation indexes currentStage=9, count=10 after
    // dropping the report ID; hence indices 10 and 11 in the raw HID buffer.
    const active = res[10], count = res[11];
    if (!Number.isInteger(count) || count < 1 || count > 5 || active < 1 || active > count) {
        if (log) device.log("RF stage read: invalid active/count: " + active + "/" + count +
            "; raw=" + res.slice(9, 21).map(v => v.toString(16).padStart(2,"0")).join(" "));
        return null;
    }
    const stages = [];
    for (let i = 0; i < count; i++) {
        const o = 13 + i * 7;
        const x = res[o] * 256 + res[o+1], y = res[o+2] * 256 + res[o+3];
        if (![x,y].every(v => Number.isInteger(v) && v >= 100 && v <= 30000)) {
            if (log) device.log("RF stage read: invalid DPI at stage " + (i+1) +
                "; raw=" + res.slice(o-1, o+6).map(v => v.toString(16).padStart(2,"0")).join(" "));
            return null;
        }
        stages.push([x,y]);
    }
    // Keep complete 7-byte per-stage records (stage index, X/Y DPI, two unknown bytes).
    // Preserve the unknown bytes and all unaffected stage records during the test write.
    const rawEntries = res.slice(12, 12 + 7 * count);
    if (rawEntries.length !== 7 * count) {
        if (log) device.log("RF stage read: incomplete raw stage records; refusing stage writes.");
        return null;
    }
    const snapshot = {active,count,stages,rawEntries,storageSelector,at:Date.now()};
    if (storageSelector === 1) lastStageSnapshot = snapshot;
    if (log) device.log("RF " + (storageSelector === 1 ? "onboard stages" : "selector 0 stages") + " (read only): active=" + active + ", count=" + count +
        ", DPI=" + stages.map((v,i) => (i+1)+":"+v[0]+"/"+v[1]).join(", "));
    return snapshot;
}

// v4.4.5: No new writes. Compare class 04/86 GET with argument 1 (known)
// and argument 0 (experimental, read-only). Do not assume selector 0 is
// supported, or that either result proves flash persistence.
function CompareDpiStorageSelectors() {
    if (liveCycleCapture && !liveCycleCapture.complete) {
        device.log("RF storage diagnostic: finish or interrupt current DPI-cycle capture first. No commands sent.");
        return;
    }
    device.log("RF storage diagnostic: READ ONLY; GET DPI stages selector=1 then selector=0; no stage/profile/flash SET commands.");
    const stored = ReadMouseStages(true, 1);
    if (!stored) {
        device.log("RF storage diagnostic: selector=1 unavailable; skipping selector=0 for safety.");
        return;
    }
    const alternate = ReadMouseStages(true, 0);
    if (!alternate) {
        device.log("RF storage diagnostic: selector=0 unsupported, Busy, or unavailable. This does NOT indicate a mouse fault.");
    } else {
        const same = stored.count === alternate.count && stored.active === alternate.active &&
            stored.stages.every((v,i) => alternate.stages[i] && v[0] === alternate.stages[i][0] && v[1] === alternate.stages[i][1]);
        device.log("RF storage diagnostic: selector comparison=" + (same ? "SAME" : "DIFFERENT") +
            "; selector=1 active=" + stored.active + ", selector=0 active=" + alternate.active +
            ". Selector meaning on this firmware is not established.");
    }
    const response = MouseConfigCommand(0x04, 0x85, [0x00], true);
    const x = response ? response[10]*256+response[11] : null;
    const y = response ? response[12]*256+response[13] : null;
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 100 || y < 100 || x > 30000 || y > 30000) {
        device.log("RF storage diagnostic: live DPI read unavailable; no active-stage inference.");
        return;
    }
    const matches = table => table.stages.map((v,i) => v[0]===x && v[1]===y ? i+1 : null).filter(v=>v!==null);
    const storedMatches = matches(stored);
    const altMatches = alternate ? matches(alternate) : [];
    device.log("RF storage diagnostic: live DPI=" + x + "/" + y +
        "; selector=1 matching stage(s)=" + (storedMatches.join(",") || "none") +
        (alternate ? "; selector=0 matching stage(s)=" + (altMatches.join(",") || "none") : "") +
        "; reported active stage selector=1=" + stored.active +
        ". DPI matches are only inferred positions, not independent proof of active stage or persistence.");
}
// v4.4.7: Audit the same two already-verified GETs without probing unknown
// commands or issuing SETs. Snapshots persist in this plugin session only.
// The log contains a stable printable signature for comparison across a
// restart/power-cycle (when JavaScript state has been reset).
let persistenceAuditBaseline = null;
function PersistenceAuditTableSignature(snapshot) {
    if (!snapshot) return "UNAVAILABLE";
    return "active=" + snapshot.active + ";count=" + snapshot.count + ";dpi=" +
        snapshot.stages.map(v => v[0] + "/" + v[1]).join(",") + ";records=" +
        snapshot.rawEntries.map(v => v.toString(16).padStart(2, "0")).join("");
}
function PersistenceAuditRead(label) {
    if (liveCycleCapture && !liveCycleCapture.complete) {
        device.log("RF persistence audit: finish the running DPI-cycle capture first; no GET commands issued.");
        return null;
    }
    device.log("RF persistence audit: " + label + "; READ ONLY selectors 1 and 0, plus current DPI; no SET or flash command.");
    const selector1 = ReadMouseStages(false, 1);
    const selector0 = ReadMouseStages(false, 0);
    const reply = MouseConfigCommand(0x04, 0x85, [0x00], true);
    let current = "UNAVAILABLE";
    if (reply && reply.length >= 14) {
        const x = reply[10] * 256 + reply[11], y = reply[12] * 256 + reply[13];
        if (x >= 100 && x <= 30000 && y >= 100 && y <= 30000) current = x + "/" + y;
    }
    const snap = {
        selector1: PersistenceAuditTableSignature(selector1),
        selector0: PersistenceAuditTableSignature(selector0), current
    };
    device.log("RF persistence audit: " + label + " selector=1 " + snap.selector1);
    device.log("RF persistence audit: " + label + " selector=0 " + snap.selector0);
    device.log("RF persistence audit: " + label + " liveDPI=" + snap.current +
        "; these GET results alone DO NOT establish flash persistence.");
    return snap;
}
function CapturePersistenceAudit() {
    const snapshot = PersistenceAuditRead("BASELINE");
    if (!snapshot) return;
    persistenceAuditBaseline = snapshot;
    device.log("RF persistence audit: baseline captured in this SignalRGB plugin session. " +
        "To test power-cycle persistence, copy these lines, power-cycle the mouse, " +
        "then run Compare persistence snapshot. After a plugin/SignalRGB restart, " +
        "the baseline is lost; compare logged signatures manually.");
}
function ComparePersistenceAudit() {
    const current = PersistenceAuditRead("COMPARISON");
    if (!current) return;
    if (!persistenceAuditBaseline) {
        device.log("RF persistence audit: no in-session baseline. Compare the printed selector signatures with an earlier captured log; no persistence conclusion is automatic.");
        return;
    }
    for (const key of ["selector1", "selector0", "current"]) {
        const old = persistenceAuditBaseline[key];
        const now = current[key];
        device.log("RF persistence audit: " + key + "=" +
            ((old === "UNAVAILABLE" || now === "UNAVAILABLE") ? "INCONCLUSIVE" : (old === now ? "SAME" : "CHANGED")) +
            "; before=" + old + "; after=" + now);
    }
    device.log("RF persistence audit: change detection is observational only; mouse power-cycle versus host/plugin restart is not independently detectable here.");
}

// v4.4.8: DOCUMENTATION ONLY. The candidate VARSTORE=1 SET packet is
// deliberately NEVER sent. Using two proven GET commands, print a safe
// comparison and a conceptual candidate layout; the 35K dock implementation
// is not proof that persistent writes are safe on the original V3 Pro.
function ReviewPersistentWriteCandidate() {
    if (liveCycleCapture && !liveCycleCapture.complete) {
        device.log("RF persistence protocol: finish current DPI-cycle capture first; no commands issued.");
        return;
    }
    device.log("RF persistence protocol: READ ONLY audit; no SET DPI stages (04/06) or profile writes will be sent.");
    const working = ReadMouseStages(false, 0);
    const stored = ReadMouseStages(false, 1);
    if (!working || !stored) {
        device.log("RF persistence protocol: INCONCLUSIVE; one or both proven stage GETs did not respond. No write was sent.");
        return;
    }
    const describe = t => t.stages.map((v,i) => (i+1)+":"+v[0]+"/"+v[1]).join(", ");
    device.log("RF persistence protocol: working selector 0 active=" + working.active +
        " count=" + working.count + " stages=" + describe(working));
    device.log("RF persistence protocol: stored selector 1 active=" + stored.active +
        " count=" + stored.count + " stages=" + describe(stored));
    const changed = [];
    if (working.count === stored.count) {
        for (let i=0; i<working.count; i++) {
            const w=working.stages[i], t=stored.stages[i];
            if (w[0] !== t[0] || w[1] !== t[1]) {
                changed.push((i+1)+":"+t.join("/")+"->"+w.join("/"));
            }
        }
    }
    device.log("RF persistence protocol: working-vs-stored " +
        (working.count !== stored.count ? "STAGE COUNT DIFFERS" : (changed.length ? "DIFFERENT stages="+changed.join(", ") : "SAME")) +
        "; this is observation, not evidence of a successful persistent write.");
    device.log("RF persistence protocol: CANDIDATE ONLY (NOT TRANSMITTED): class=04 id=06 size=0x26 (38), " +
        "first data byte=01 (VARSTORE), active stage 1-based, count, then 7 bytes per stage " +
        "[0-based index, X hi/lo, Y hi/lo, reserved, reserved].");
    device.log("RF persistence protocol: NO persistent-save action is implemented. " +
        "Reference implementations vary by model/transport; require backup, model-specific validation, and power-cycle confirmation first.");
}

// v4.4.3: The monitor's backoff/failure counters describe *past* reads and must
// not determine whether a one-shot stage write can run right now. Probe current
// live DPI synchronously using the known read-only RF command. Never infer
// health from the stored-stage read: it uses a different command path.
function ProbeLiveDpiBeforeStageWrite() {
    const priorMode = dpiMonitorMode;
    const priorFailures = dpiReadFailures;
    for (let attempt=1; attempt<=2; attempt++) {
        const response = MouseConfigCommand(0x04, 0x85, [0x00], true);
        const x = response ? response[10]*256 + response[11] : null;
        const y = response ? response[12]*256 + response[13] : null;
        if (Number.isInteger(x) && Number.isInteger(y) &&
            x>=100 && x<=30000 && y>=100 && y<=30000) {
            dpiMonitorMode = "active";
            dpiReadFailures = 0;
            lastDpiPoll = Date.now();
            // Keep cycle capture's starting value fresh; don't generate an alert
            // for a probe that was made only as a write prerequisite.
            lastKnownDpiX = x;
            lastKnownDpiY = y;
            suppressNextDpiAlert = true;
            device.log("RF stage edit: LIVE DPI probe OK " + x + "/" + y +
                " on attempt " + attempt + " (previous monitor=" + priorMode +
                ", failures=" + priorFailures + ").");
            return {x,y};
        }
        if (attempt===1) device.pause(35);
    }
    device.log("RF stage edit: REFUSED; fresh live DPI probe failed twice " +
        "(monitor=" + priorMode + ", previous failures=" + priorFailures +
        "). Mouse may be sleeping, disconnected, or returning Busy. No write sent.");
    return null;
}

// v4.4 guarded single-stage write. Hardware behavior is not yet fully characterized.
// Never automatically run on plugin start, reconnect, or property change.
// v4.4.6: Read both DPI tables after a single temporary write. These GETs
// never issue another SET. Selector 0 was observed to match the effective
// temporary stage table on this Basilisk V3 Pro; selector 1 remained baseline.
// A selector-0 match verifies the reported working table, NOT flash persistence.
function VerifyTemporaryDpiReadback(before, expected, description) {
    device.pause(80);
    const working = ReadMouseStages(false, 0);
    const stored = ReadMouseStages(false, 1);
    const equalsTable = (snapshot, stages) => !!snapshot &&
        snapshot.count === stages.length && snapshot.stages.length === stages.length &&
        stages.every((v,i) => snapshot.stages[i][0] === v[0] && snapshot.stages[i][1] === v[1]);
    const format = snapshot => snapshot ?
        snapshot.stages.map((v,i) => (i+1) + ':' + v.join('/')).join(', ') : 'unavailable';
    device.log('RF stage verify: selector=0 working readback=' + format(working));
    device.log('RF stage verify: selector=1 stored readback=' + format(stored));
    if (!working) {
        device.log('RF stage verify: INCONCLUSIVE DIRECT; selector=0 unavailable. Physical DPI cycle can independently verify. No retry write.');
    } else if (equalsTable(working, expected)) {
        device.log('RF stage verify: VERIFIED WORKING TABLE ' + description +
            '; selector=0 matches ALL requested stages; selector=1 baseline=' +
            (equalsTable(stored, before.stages) ? 'UNCHANGED' : (stored ? 'DIFFERENT' : 'UNAVAILABLE')) +
            '. Persistent onboard saving NOT established.');
    } else if (equalsTable(working, before.stages)) {
        device.log('RF stage verify: UNCHANGED WORKING TABLE; selector=0 still matches baseline. ' +
            'No write retry; physical DPI cycle is recommended if acknowledgment was ambiguous.');
    } else {
        device.log('RF stage verify: INCONCLUSIVE DIRECT; selector=0 differs from both baseline and requested full tables. ' +
            'No write retry; use physical DPI-cycle verification.');
    }
    if (!stored) {
        device.log('RF stage verify: selector=1 unavailable; stored configuration cannot be assessed.');
    } else if (!equalsTable(stored, before.stages)) {
        device.log('RF stage verify: WARNING; selector=1 differs from the pre-write baseline. ' +
            'Do not assume this is a safe or persistent profile change.');
    }
    return {working, stored, directMatch: equalsTable(working, expected)};
}

// v4.5.0: Stage edits are previewed against fresh selector-1 records before a
// deliberate, one-shot onboard write. No automatic retries on ambiguous ACKs.
function SameDpiTable(snapshot, expected) {
    return !!snapshot && snapshot.count === expected.length && snapshot.stages.length === expected.length &&
        expected.every((pair,i) => snapshot.stages[i][0] === pair[0] && snapshot.stages[i][1] === pair[1]);
}
function FormatDpiTable(snapshot) {
    return snapshot ? snapshot.stages.map((v,i) => (i+1)+":"+v.join("/")).join(", ") : "UNAVAILABLE";
}
let onboardSavePreview = null;
let lastVerifiedOnboardSave = null; // session-only; never implies physical power-cycle persistence
function SnapshotSignature(s) {
    return s && s.rawEntries && s.rawEntries.length === s.count*7 ?
        [s.active,s.count,...s.rawEntries].join(',') : null;
}
function SelectedStageTargets() {
    return [[MouseStageUse1,Number(MouseStageValue1)],
            [MouseStageUse2,Number(MouseStageValue2)],
            [MouseStageUse3,Number(MouseStageValue3)],
            [MouseStageUse4,Number(MouseStageValue4)],
            [MouseStageUse5,Number(MouseStageValue5)]];
}
function MakeOnboardPlan(stored, working) {
    if (!stored || !working || stored.count!==5 || working.count!==5 ||
        stored.active!==working.active || !SameDpiTable(working,stored.stages) ||
        !stored.rawEntries || stored.rawEntries.length!==35 ||
        !working.rawEntries || working.rawEntries.length!==35 ||
        !stored.rawEntries.every((v,i) => i%7===0 ? v===Math.floor(i/7)+1 : (i%7 >=5 ? v===0 : true)) ||
        !working.rawEntries.every((v,i) => i%7===0 ? v===Math.floor(i/7)+1 : (i%7 >=5 ? v===0 : true))) {
        return {error:'expected five valid, matching working/stored stages, identical active stage, canonical 1-based stage indexes and zero reserved bytes'};
    }
    const target = stored.stages.map(pair=>pair.slice());
    const changes=[];
    const choices=SelectedStageTargets();
    for(let i=0;i<5;i++) {
        if (!choices[i][0]) continue;
        const dpi=choices[i][1];
        if (!Number.isInteger(dpi) || dpi<400 || dpi>30000 || dpi%100!==0)
            return {error:'invalid Stage '+(i+1)+' target; require whole 100-DPI increments in 400..30000'};
        if (target[i][0]!==dpi || target[i][1]!==dpi) {
            changes.push('stage '+(i+1)+':'+target[i].join('/')+'->'+dpi+'/'+dpi);
            target[i]=[dpi,dpi];
        }
    }
    if (!changes.length) return {error:'NO CHANGE; no selected stage differs from the stored configuration'};
    const payload=[1,stored.active,stored.count];
    for (let i=0;i<5;i++) {
        const rec=stored.rawEntries.slice(i*7,i*7+7);
        rec[1]=(target[i][0]>>8)&255;
        rec[2]=target[i][0]&255;
        rec[3]=(target[i][1]>>8)&255;
        rec[4]=target[i][1]&255;
        payload.push(...rec);
    }
    if (payload.length!==38) return {error:'invalid packet length; refused'};
    return {target,changes,payload,signature:SnapshotSignature(stored)};
}
function PreviewOnboardDpiSave() {
    onboardSavePreview=null;
    if (stageWriteAttemptedThisSession || pendingVolatileStageEdit || (liveCycleCapture && !liveCycleCapture.complete)) {
        device.log('RF onboard editor: PREVIEW REFUSED; finish previous write/capture.'); return;
    }
    const stored=ReadMouseStages(false,1),working=ReadMouseStages(false,0);
    const plan=MakeOnboardPlan(stored,working);
    device.log('RF onboard editor: READ ONLY stored='+FormatDpiTable(stored)+'; working='+FormatDpiTable(working));
    if (plan.error) {device.log('RF onboard editor: PREVIEW REFUSED: '+plan.error+'. No write sent.');return;}
    onboardSavePreview={at:Date.now(),signature:plan.signature,expected:plan.target,
        payload:plan.payload,changes:plan.changes};
    device.log('RF onboard editor: PREVIEW READY changedStages='+plan.changes.length+' changes='+plan.changes.join(', ')+
        '; planned stored='+plan.target.map((v,i)=>(i+1)+':'+v.join('/')).join(', ')+
        '; valid for 120 seconds; NO WRITE SENT. Save requires BOTH unlocks and SAVE action.');
}
function SavePreviewedOnboardDpi() {
    if (!onboardSavePreview || Date.now()-onboardSavePreview.at>120000) {
        onboardSavePreview=null;
        device.log('RF onboard editor: SAVE REFUSED; run fresh PREVIEW within 120 seconds. No write sent.'); return;
    }
    if (!MouseStageWriteUnlock || !MousePersistentWriteConfirm) {
        device.log('RF onboard editor: SAVE REFUSED; both write unlocks are required. No write sent.'); return;
    }
    if (stageWriteAttemptedThisSession || pendingVolatileStageEdit || (liveCycleCapture && !liveCycleCapture.complete)) {
        device.log('RF onboard editor: SAVE REFUSED; earlier write or active capture. No write sent.');return;
    }
    // Re-read immediately before writing, and re-evaluate user selections.
    const stored=ReadMouseStages(false,1),working=ReadMouseStages(false,0);
    const plan=MakeOnboardPlan(stored,working);
    const preview=onboardSavePreview;
    if (plan.error || plan.signature!==preview.signature ||
        plan.payload.join(',')!==preview.payload.join(',')) {
        onboardSavePreview=null;
        device.log('RF onboard editor: SAVE REFUSED; stored baseline or selected targets changed since preview ('+
            (plan.error||'signature/payload mismatch')+'). Review again. No write sent.');return;
    }
    if (!ProbeLiveDpiBeforeStageWrite()) return;
    // Preserve a recoverable backup in log before any write; no filesystem API in SignalRGB.
    device.log('RF onboard editor: BACKUP BEFORE WRITE active='+stored.active+' count='+stored.count+
        ' stored='+FormatDpiTable(stored)+' raw='+stored.rawEntries.map(v=>v.toString(16).padStart(2,'0')).join(''));
    device.log('RF onboard editor: SAVING EXACTLY ONCE selector=1 class=04 cmd=06 changes='+plan.changes.join(', ')+
        '; no automatic retry after timeout or Busy.');
    // Consume preview and session write allowance before transmission, even on HID errors.
    onboardSavePreview=null;
    stageWriteAttemptedThisSession=true;
    let reply=null;
    try {reply=MouseConfigCommand(0x04,0x06,plan.payload,true,0x26);}
    catch(e) {device.log('RF onboard editor: HID EXCEPTION '+String(e)+'; outcome unknown, DO NOT RETRY.');}
    device.log('RF onboard editor: ACK='+ (reply?'received':'ambiguous/busy/no response')+'; readback is authoritative for immediate verification.');
    device.pause(120);
    const afterStored=ReadMouseStages(false,1),afterWorking=ReadMouseStages(false,0);
    const storedOK=SameDpiTable(afterStored,plan.target),workingOK=SameDpiTable(afterWorking,plan.target);
    device.log('RF onboard editor: AFTER stored='+FormatDpiTable(afterStored)+'; working='+FormatDpiTable(afterWorking));
    device.log('RF onboard editor: IMMEDIATE '+(storedOK&&workingOK?'READBACK VERIFIED':'READBACK NOT VERIFIED')+
        '; selector1='+ (storedOK?'MATCH':'MISMATCH/UNKNOWN')+' selector0='+(workingOK?'MATCH':'MISMATCH/UNKNOWN')+
        '; changedStages='+plan.changes.length+'; power-cycle mouse then AUDIT saved DPI profile (read only); DO NOT RETRY.');
    if (storedOK && workingOK) {
        lastVerifiedOnboardSave={expected:plan.target.map(pair=>pair.slice()),changes:plan.changes.slice()};
    }
}
// Read-only verification after a *manual* mouse power cycle. The host cannot attest to
// a real power cycle; this compares readbacks against the most recent save in-session.
function AuditSavedOnboardDpi() {
    const stored=ReadMouseStages(false,1),working=ReadMouseStages(false,0);
    device.log('RF onboard audit: READ ONLY stored='+FormatDpiTable(stored)+'; working='+FormatDpiTable(working)+
        '; no SET commands sent.');
    if (!stored || !working) {
        device.log('RF onboard audit: INCONCLUSIVE: stage read unavailable. No writes or retries.');
        return;
    }
    if (!lastVerifiedOnboardSave) {
        device.log('RF onboard audit: NO IN-SESSION SAVE BASELINE; compare these values to pre-power-cycle log.');
        return;
    }
    const matchStored=SameDpiTable(stored,lastVerifiedOnboardSave.expected);
    const matchWorking=SameDpiTable(working,lastVerifiedOnboardSave.expected);
    const status=(matchStored&&matchWorking)?'MATCH':'MISMATCH';
    device.log('RF onboard audit: '+status+' against last verified immediate save; selector1='+(matchStored?'MATCH':'MISMATCH')+
        '; selector0='+(matchWorking?'MATCH':'MISMATCH')+
        '; requestedChanges='+lastVerifiedOnboardSave.changes.join(', ')+
        '; power-cycle persistence requires that the mouse was physically turned off and back on before this audit.');
}

let stageWriteAttemptedThisSession = false;
function ApplyOneDpiStageExperiment() {
    if (!MouseStageWriteUnlock) {
        device.log("RF stage edit: REFUSED; unlock one experimental stage write first.");
        return;
    }
    if (stageWriteAttemptedThisSession) {
        device.log("RF stage edit: REFUSED; one write already attempted in this plugin session. Restart SignalRGB before another trial.");
        return;
    }
    // A previous read-only capture must not supply stale samples to the write
    // verification. The write will start a brand-new capture after sending.
    if (liveCycleCapture && !liveCycleCapture.complete) {
        device.log("RF stage edit: stopping previous DPI-cycle capture before write preparation.");
        liveCycleCapture.complete = true;
    }
    liveCycleCapture = null;
    if (pendingVolatileStageEdit) {
        device.log("RF stage edit: REFUSED; prior write still awaiting physical verification. No write sent.");
        return;
    }
    const selected = Number(MouseStageEditNumber);
    const desired = Number(MouseStageEditDpi);
    if (!Number.isInteger(selected) || selected < 1 || selected > 5 ||
        !Number.isInteger(desired) || desired < 400 || desired > 30000 || desired % 100 !== 0) {
        device.log("RF stage edit: REFUSED; select stage 1-5 and DPI 400-30000 in steps of 100.");
        return;
    }
    const before = ReadMouseStages(true);
    if (!before || selected > before.count || !before.stages[selected-1] ||
        !before.rawEntries || before.rawEntries.length !== 7*before.count) {
        device.log("RF stage edit: REFUSED; complete fresh onboard snapshot unavailable.");
        return;
    }
    if (before.stages[selected-1][0] === desired && before.stages[selected-1][1] === desired) {
        device.log("RF stage edit: NO CHANGE; stage " + selected + " already reads " + desired + " DPI.");
        return;
    }
    // Razer_Modern_Mouse.js setDeviceDPI sends 0x26/0x04/0x06 with
    // saveToFlash, activeStage, stageCount, then 7-byte stage records.
    // Here the reserved bytes are zeroed and only one stage DPI differs.
    // The write appears to affect a temporary live table; stored stage readback may differ.
    const payload = [0x00, before.active, before.count];
    for (let i=0; i<before.count; i++) {
        const x = i === selected-1 ? desired : before.stages[i][0];
        const y = i === selected-1 ? desired : before.stages[i][1];
        payload.push(i, (x>>8)&255, x&255, (y>>8)&255, y&255, 0, 0);
    }
    while (payload.length < 38) payload.push(0);
    if (payload.length !== 38) {
        device.log("RF stage edit: REFUSED; unexpected payload length " + payload.length);
        return;
    }
    // A successful *stored* stage read does not prove that live DPI transport
    // is working. Probe directly immediately before the write, ignoring any
    // stale sleep/backoff flag but refusing if this fresh query fails.
    if (!ProbeLiveDpiBeforeStageWrite()) return;
    // Lock before sending: a Busy/ambiguous reply may still have changed the mouse.
    stageWriteAttemptedThisSession = true;
    device.log("RF stage edit: attempting ONE write, stage=" + selected +
        " from=" + before.stages[selected-1].join("/") + " to=" + desired +
        ", active=" + before.active + ", saveToFlash=0. Firmware persistence is unverified.");
    const reply = MouseConfigCommand(0x04, 0x06, payload, true, 0x26);
    device.log("RF stage edit: temporary write " + (reply ? "acknowledged" : "response ambiguous") +
        "; a Busy response is NOT proof that nothing changed. No flash-save request was made.");
    pendingVolatileStageEdit = {
        selected: selected, desired: desired,
        oldX: before.stages[selected-1][0], oldY: before.stages[selected-1][1],
        beforeStages: before.stages.map(stage => stage.slice()),
        started: Date.now()
    };
    const expected = before.stages.map((stage, i) => i === selected - 1 ? [desired,desired] : stage.slice());
    pendingVolatileStageEdit.expectedStages = expected;
    const verdict = VerifyTemporaryDpiReadback(before, expected, 'stage ' + selected + '=' + desired + '/' + desired);
    StartLiveCycleCapture('optional independent physical verification after one temporary stage write');
    device.log('RF stage edit: ' + (verdict.directMatch ? 'DIRECT READBACK PASSED' : 'DIRECT READBACK NOT CONFIRMED') +
        '; physical DPI cycling is OPTIONAL independent verification (recommended if direct result was inconclusive). ' +
        'Do NOT repeat this write in the same session.');
}

// v4.4.4: exactly ONE stage-table write containing every explicitly checked edit.
// Each unchecked stage comes from a fresh stored snapshot, not hard-coded defaults.
// This is a volatile experiment; the dock may return Busy even when applied.
function ApplySelectedDpiStagesExperiment() {
    if (!MouseStageWriteUnlock) {
        device.log("RF stage batch: REFUSED; unlock one experimental stage write first.");
        return;
    }
    if (stageWriteAttemptedThisSession || pendingVolatileStageEdit) {
        device.log("RF stage batch: REFUSED; an experimental write was already attempted this session. No write sent.");
        return;
    }
    if (liveCycleCapture && !liveCycleCapture.complete) {
        liveCycleCapture.complete = true;
        device.log("RF stage batch: stopping earlier diagnostic capture.");
    }
    liveCycleCapture = null;
    const targets = [
        [MouseStageUse1, Number(MouseStageValue1)],
        [MouseStageUse2, Number(MouseStageValue2)],
        [MouseStageUse3, Number(MouseStageValue3)],
        [MouseStageUse4, Number(MouseStageValue4)],
        [MouseStageUse5, Number(MouseStageValue5)]
    ];
    const before = ReadMouseStages(true);
    if (!before || !before.rawEntries || before.rawEntries.length !== before.count*7) {
        device.log("RF stage batch: REFUSED; complete fresh stored-stage snapshot unavailable. No write sent.");
        return;
    }
    const proposed = before.stages.map(v => v.slice());
    const changes = [];
    for (let i=0; i<targets.length; i++) {
        if (!targets[i][0]) continue;
        if (i >= before.count) {
            device.log("RF stage batch: REFUSED; selected stage " + (i+1) + " exceeds stored count " + before.count + ". No write sent.");
            return;
        }
        const dpi = targets[i][1];
        if (!Number.isInteger(dpi) || dpi < 400 || dpi > 30000 || dpi % 100 !== 0) {
            device.log("RF stage batch: REFUSED; invalid requested DPI for stage " + (i+1) + ". No write sent.");
            return;
        }
        if (proposed[i][0] !== dpi || proposed[i][1] !== dpi) {
            changes.push((i+1) + ":" + proposed[i].join("/") + "->" + dpi + "/" + dpi);
            proposed[i] = [dpi,dpi];
        }
    }
    if (changes.length === 0) {
        device.log("RF stage batch: NO CHANGE; no checked stage differs from fresh stored readback. No write sent.");
        return;
    }
    // Same verified v4.4.3 canonical 0x04/0x06 temporary table format.
    // Do not use the UI defaults for any unchecked stage.
    const payload = [0x00, before.active, before.count];
    for (let i=0; i<before.count; i++) {
        const x=proposed[i][0], y=proposed[i][1];
        payload.push(i, (x>>8)&255, x&255, (y>>8)&255, y&255, 0, 0);
    }
    while (payload.length<38) payload.push(0);
    if (payload.length !== 38) {
        device.log("RF stage batch: REFUSED; bad packet length " + payload.length + ". No write sent.");
        return;
    }
    if (!ProbeLiveDpiBeforeStageWrite()) return;
    // Lock BEFORE sending; a Busy response does not make retries safe.
    stageWriteAttemptedThisSession = true;
    device.log("RF stage batch: sending ONE temporary write, saveToFlash=0, active=" + before.active +
        ", changes=" + changes.join(", ") + ". No automatic retry.");
    const reply=MouseConfigCommand(0x04,0x06,payload,true,0x26);
    device.log("RF stage batch: write response=" + (reply ? "acknowledged" : "ambiguous/busy") +
        "; do not retry. Selector 0 and 1 will be read for direct verification.");
    pendingVolatileStageEdit = {
        beforeStages:before.stages.map(v=>v.slice()), expectedStages:proposed,
        selected:0, desired:0, summary:changes.join(", "), started:Date.now()
    };
    const verdict = VerifyTemporaryDpiReadback(before, proposed, changes.join(', '));
    StartLiveCycleCapture('optional independent physical verification after one temporary batch write');
    device.log('RF stage batch: ' + (verdict.directMatch ? 'DIRECT READBACK PASSED' : 'DIRECT READBACK NOT CONFIRMED') +
        '; physical DPI cycling is OPTIONAL independent verification (recommended if direct result was inconclusive). ' +
        'Do NOT repeat this write in the same session.');
}

// Repeatable working-stage selection. One in-flight attempt at a time; no auto retries.
// The active stage may legitimately differ from persistent storage after a prior selection.
let lastActiveStageAttemptAt = 0;
let activeStageBusy = false;
let preferredStagePreview = null;
function CanonicalStageTable(s) {
    return !!s && s.count===5 && s.rawEntries && s.rawEntries.length===35 &&
        s.rawEntries.every((v,i)=>i%7===0?v===Math.floor(i/7)+1:(i%7>=5?v===0:true));
}
function SelectWorkingDpiStage() {
    if (activeStageBusy || stageWriteAttemptedThisSession || pendingVolatileStageEdit ||
        (liveCycleCapture && !liveCycleCapture.complete)) {
        device.log('RF active stage: REFUSED; ongoing stage write/capture.'); return;
    }
    if (Date.now()-lastActiveStageAttemptAt<1500) {
        device.log('RF active stage: cooldown; no command sent.'); return;
    }
    const target=Number(MouseDpiStageTarget);
    if (!Number.isInteger(target) || target<1 || target>5) {device.log('RF active stage: invalid target 1..5.');return;}
    activeStageBusy=true;
    try {
        const working=ReadMouseStages(false,0),stored=ReadMouseStages(false,1);
        if (!CanonicalStageTable(working) || !CanonicalStageTable(stored) || !SameDpiTable(working,stored.stages)) {
            device.log('RF active stage: REFUSED invalid stage table or working/stored DPI values differ.');return;
        }
        if (working.active===target) {device.log('RF active stage: already '+target+'; NO WRITE.');return;}
        if (!ProbeLiveDpiBeforeStageWrite()) return;
        const payload=[0,target,working.count,...working.rawEntries];
        if (payload.length!==38) return;
        lastActiveStageAttemptAt=Date.now();
        let ack=null;
        device.log('RF active stage: setting WORKING stage '+working.active+' -> '+target+'; no flash save; no retry.');
        try {ack=MouseConfigCommand(0x04,0x06,payload,true,0x26);} catch(e) {device.log('RF active stage: HID exception '+String(e));}
        device.pause(120);
        const a=ReadMouseStages(false,0),b=ReadMouseStages(false,1);
        const ok=!!a && !!b && a.active===target && b.active===stored.active && SameDpiTable(a,working.stages) && SameDpiTable(b,stored.stages);
        device.log('RF active stage: '+(ok?'VERIFIED WORKING STAGE':'NOT VERIFIED')+
            '; requested='+target+' working='+(a?a.active:'?')+' stored='+(b?b.active:'?')+
            '; ack='+(ack?'acknowledged':'ambiguous/busy')+'; no retry.');
        if (ok) {lastDpiPoll=0; preferredStagePreview=null;}
    } finally {activeStageBusy=false;}
}
function PreviewPreferredActiveStageSave() {
    preferredStagePreview=null;
    if (activeStageBusy || stageWriteAttemptedThisSession || pendingVolatileStageEdit) {
        device.log('RF preferred stage: PREVIEW REFUSED; other operation active.');return;
    }
    const target=Number(MouseDpiStageTarget);
    const stored=ReadMouseStages(false,1),working=ReadMouseStages(false,0);
    if (!CanonicalStageTable(stored) || !CanonicalStageTable(working) || !SameDpiTable(working,stored.stages) ||
        !Number.isInteger(target)||target<1||target>5) {
        device.log('RF preferred stage: PREVIEW REFUSED; invalid stage table/target.');return;
    }
    if (stored.active===target) {device.log('RF preferred stage: NO CHANGE; stored active stage already '+target);return;}
    preferredStagePreview={at:Date.now(),signature:SnapshotSignature(stored),target:target};
    device.log('RF preferred stage: PREVIEW READY stored active '+stored.active+' -> '+target+
        '; all five DPI settings unchanged; valid 120 seconds. No write sent. Save requires BOTH unlocks.');
}
function SavePreferredActiveStage() {
    if (!preferredStagePreview || Date.now()-preferredStagePreview.at>120000 ||
        !MouseStageWriteUnlock || !MousePersistentWriteConfirm || stageWriteAttemptedThisSession || activeStageBusy) {
        device.log('RF preferred stage: SAVE REFUSED; fresh preview, both unlocks, and unused write allowance required.');return;
    }
    const preview=preferredStagePreview;
    const stored=ReadMouseStages(false,1),working=ReadMouseStages(false,0);
    if (!CanonicalStageTable(stored)||!CanonicalStageTable(working)||!SameDpiTable(working,stored.stages)||
        SnapshotSignature(stored)!==preview.signature || Number(MouseDpiStageTarget)!==preview.target) {
        preferredStagePreview=null;
        device.log('RF preferred stage: SAVE REFUSED; baseline/target changed.');return;
    }
    if (!ProbeLiveDpiBeforeStageWrite()) return;
    const payload=[1,preview.target,stored.count,...stored.rawEntries];
    if (payload.length!==38) return;
    device.log('RF preferred stage: BACKUP active='+stored.active+' table='+FormatDpiTable(stored));
    stageWriteAttemptedThisSession=true;
    preferredStagePreview=null;
    onboardSavePreview=null;
    device.log('RF preferred stage: ONE STORED write '+stored.active+' -> '+preview.target+'; no automatic retry.');
    let ack=null;
    try {ack=MouseConfigCommand(0x04,0x06,payload,true,0x26);} catch(e) {device.log('RF preferred stage: HID exception '+String(e));}
    device.pause(120);
    const a=ReadMouseStages(false,0),b=ReadMouseStages(false,1);
    const ok=!!a&&!!b&&a.active===preview.target&&b.active===preview.target&&SameDpiTable(a,stored.stages)&&SameDpiTable(b,stored.stages);
    device.log('RF preferred stage: '+(ok?'IMMEDIATE READBACK VERIFIED':'READBACK INCONCLUSIVE')+
        '; working active='+(a?a.active:'?')+' stored active='+(b?b.active:'?')+
        '; ACK='+(ack?'received':'ambiguous/busy')+'; physical power-cycle required to confirm persistence. DO NOT RETRY.');
    if (ok) lastDpiPoll=0;
}
function LogDockUsbIdentity() {
    device.log('RF dock USB identity: VID=0x1532 PID=0x00A4; HID interface=0 usage=0x0002 usage_page=0x0001 collection=0. Matched by SignalRGB VendorId/ProductId exports. Paired mouse model ID not established by this USB value.');
}
let lastManualAction = "Idle (no writes)";
export function onMouseControlActionChanged() {
    const action = String(MouseControlAction);
    if (action === "Idle (no writes)" || action === lastManualAction) {
        lastManualAction = action;
        return;
    }
    lastManualAction = action;
    if (action === "SHOW live mouse status (read only)") ShowLiveMouseStatus();
    else if (action === "PROBE paired-device identity (read only)") ProbePairedMouseIdentity();
    else if (action === "SELECT working DPI stage (repeatable)") SelectWorkingDpiStage();
    else if (action === "PREVIEW preferred active stage save (read only)") PreviewPreferredActiveStageSave();
    else if (action === "SAVE preferred active stage (EXPERIMENTAL)") SavePreferredActiveStage();
    else if (action === "Read Free-spin hardware state (safe)") PollWheelHardware(true);
    else if (action === "Read settings (safe)") ReadMouseSettingsOnce();
    else if (action === "Read onboard DPI stages (safe)") ReadMouseStages(true);
    else if (action === "Compare DPI storage selectors (read only)") CompareDpiStorageSelectors();
    else if (action === "AUDIT saved DPI profile (read only)") AuditSavedOnboardDpi();
    else if (action === "PREVIEW onboard DPI changes (read only)") PreviewOnboardDpiSave();
    else if (action === "SAVE previewed DPI to onboard memory (EXPERIMENTAL)") SavePreviewedOnboardDpi();
}

export function Render() {
    SendPacket(); // Original dock lighting remains active.
    if (MouseWirelessMode !== "Off") {
        const currentColor=String(MouseTestColor);
        if (MouseWirelessMode === "Canvas" || lastMouseMode !== MouseWirelessMode || currentColor !== lastMouseColor || ++lastMouseFrame >= 120) {
            SendMouseWireless(MouseWirelessMode);
            lastMouseFrame=0;
            lastMouseColor=currentColor;
        }
    }
    lastMouseMode=MouseWirelessMode;
    PollMouseDpi();
    PollWheelHardware();
    if (MouseBatteryTest) PollMouseBattery();
    // One read-only identity probe per session, only after normal RF reads are stable.
    if (MouseAutoIdentityProbe && !pairedProbeDone && Date.now() >= pairedProbeStartAt && dpiMonitorMode === "active" && dpiReadFailures === 0 && lastKnownDpiX !== null) ProbePairedMouseIdentity();
    // Retry one read-only stage snapshot occasionally until successful.
    // Never write stage values or button mappings automatically.
    if (dpiMonitorMode === "active" && dpiReadFailures === 0 && !dpiStagesLoaded && Date.now() - lastStageReadAttempt > 30000) {
        lastStageReadAttempt = Date.now();
        dpiStagesLoaded = !!ReadMouseStages(false);
    }
    if (dpiStageAlertId !== null && Date.now() > dpiStageAlertUntil) ClearDpiStageAlert();
    if (wheelAlertId !== null && Date.now() > wheelAlertUntil) { try { device.denotify(wheelAlertId); } catch (_) {} wheelAlertId=null; }
}


export function Shutdown() {
    ClearDpiStageAlert();
    if (wheelAlertId !== null) { try { device.denotify(wheelAlertId); } catch (_) {} wheelAlertId=null; }
	SendPacket(true);

}

export function Validate(endpoint) {
    return endpoint.interface === 0 && endpoint.usage === 0x0002 && endpoint.usage_page === 0x0001 && endpoint.collection === 0x0000;
}

export function ImageUrl(){
	return "https://assets.signalrgb.com/devices/brands/razer/misc/mouse-dock-pro.png";
}