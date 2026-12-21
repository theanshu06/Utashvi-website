import { shopConfig } from "./shopConfig";
import type { CartLine } from "./cartContext";

export type OrderTotals = {
  subtotal: number;
  gstAmount: number;
  gstIncluded: boolean;
  deliveryCharge: number;
  deliveryIsFree: boolean;
  grandTotal: number;
};

export function calculateTotals(lines: CartLine[]): OrderTotals {
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  // ---- GST ----
  let gstAmount = 0;
  const gstIncluded = shopConfig.gst.enabled && shopConfig.gst.includedInPrice;
  if (shopConfig.gst.enabled) {
    const rate = shopConfig.gst.percent / 100;
    gstAmount = gstIncluded
      ? subtotal - subtotal / (1 + rate) // already inside the price
      : subtotal * rate; // added on top
  }

  // ---- Delivery ----
  let deliveryCharge = 0;
  let deliveryIsFree = false;
  if (shopConfig.delivery.enabled && subtotal > 0) {
    const freeAbove = shopConfig.delivery.freeAbove;
    if (freeAbove > 0 && subtotal >= freeAbove) {
      deliveryIsFree = true;
    } else {
      deliveryCharge = shopConfig.delivery.charge;
    }
  }

  const grandTotal =
    subtotal + (gstIncluded ? 0 : gstAmount) + deliveryCharge;

  return {
    subtotal,
    gstAmount,
    gstIncluded,
    deliveryCharge,
    deliveryIsFree,
    grandTotal,
  };
}
