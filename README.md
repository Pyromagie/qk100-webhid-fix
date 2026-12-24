# QK100 Mk2 WebHID Fix

Chromium extension that lets you configure the Qwertykeys QK100 Mk2 (`36B0:3081`) on Linux with https://www.qkcfg.com/.

## Problem

While connecting, the site sends a 32-byte HID report. The keyboard reboots when it receives a report shorter than 64 bytes.
The extension pads reports to this keyboard with zeros to 64 bytes.

## Installation

1. Open `chrome://extensions` and enable developer mode.
2. Click "Load unpacked" and select this folder.
3. Reload qkcfg.com.

## Permissions

Create `/etc/udev/rules.d/70-qk100mk2.rules`:

```
KERNEL=="hidraw*", SUBSYSTEM=="hidraw", ATTRS{idVendor}=="36b0", ATTRS{idProduct}=="3081", TAG+="uaccess"
KERNEL=="hidraw*", SUBSYSTEM=="hidraw", ATTRS{idVendor}=="1919", ATTRS{idProduct}=="1919", TAG+="uaccess"
```

Then run `sudo udevadm control --reload` and replug the keyboard.
