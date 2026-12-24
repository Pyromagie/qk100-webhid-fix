// The QK100 Mk2 (36b0:3081) reboots when it receives a report shorter than 64 bytes.
// qkcfg.com sends 32 bytes; pad them with zeros here.
(() => {
  if (!window.HIDDevice) return;
  const original = HIDDevice.prototype.sendReport;
  HIDDevice.prototype.sendReport = function (reportId, data) {
    if (this.vendorId === 0x36b0 && this.productId === 0x3081 && reportId === 0 && data.byteLength < 64) {
      const bytes = ArrayBuffer.isView(data)
        ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength)
        : new Uint8Array(data);
      const padded = new Uint8Array(64);
      padded.set(bytes);
      data = padded;
    }
    return original.call(this, reportId, data);
  };
  console.info("QK100 Mk2 WebHID fix active");
})();
