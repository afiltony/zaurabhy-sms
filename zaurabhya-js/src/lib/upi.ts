import QRCode from "qrcode";

/** The UPI ID customers pay into. Override with UPI_ID / UPI_PAYEE_NAME if it changes. */
export function getUpiPayee() {
  return {
    vpa: process.env.UPI_ID || "7356796946@ptyes",
    payeeName: process.env.UPI_PAYEE_NAME || "Thomas Zacharias",
  };
}

/** upi://pay link: opens the customer's UPI app with the amount and order number filled in. */
export function buildUpiLink(amountRupees: number, orderNumber: string): string {
  const { vpa, payeeName } = getUpiPayee();
  // encodeURIComponent (not URLSearchParams) so spaces become %20; several UPI apps reject "+".
  const params = [
    ["pa", vpa],
    ["pn", payeeName],
    ["am", amountRupees.toFixed(2)],
    ["cu", "INR"],
    ["tn", orderNumber],
  ];
  return `upi://pay?${params.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join("&")}`;
}

/** The same link as an SVG QR code, for scanning from another screen. */
export function buildUpiQrSvg(link: string): Promise<string> {
  return QRCode.toString(link, { type: "svg", margin: 1, errorCorrectionLevel: "M" });
}

/** A UPI reference (UTR) is 12 digits. */
export const UTR_PATTERN = /^\d{12}$/;
