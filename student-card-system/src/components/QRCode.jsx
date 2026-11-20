
import { QRCodeCanvas } from "qrcode.react";

function QRCode({ value }) {
  return (
    <div className="qr-code">
      <div className="qr-code-frame">
        <QRCodeCanvas
          value={value || "Student ID"}
          size={112}
          level="H"
          includeMargin={true}
          fgColor="#111C44"
          bgColor="#FFFFFF"
        />
      </div>
      <div className="qr-code-caption">
        <span>Digital ID</span>
        <p>Scan to verify</p>
      </div>
    </div>
  );
}

export default QRCode;
