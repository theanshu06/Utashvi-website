import { shopConfig, currency } from "./shopConfig";
import type { CartLine } from "./cartContext";
import type { OrderTotals } from "./totals";

export type CustomerDetails = {
  name: string;
  phone: string;
  address: string;
  email: string;
  note: string;
};

/* ---------------------------------------------------------------
   A short order number so you and the customer can refer to it.
   Example: UT-251221-4821
   --------------------------------------------------------------- */
export function makeOrderId(): string {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(2);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `UT-${yy}${mm}${dd}-${rand}`;
}

/* ---------------------------------------------------------------
   The order written out as text.
   bold = true  -> WhatsApp style *bold*
   bold = false -> plain text for email
   --------------------------------------------------------------- */
export function buildOrderText(
  orderId: string,
  lines: CartLine[],
  totals: OrderTotals,
  customer: CustomerDetails,
  bold: boolean
): string {
  const b = (t: string) => (bold ? `*${t}*` : t);
  const out: string[] = [];

  out.push(b(`NEW ORDER  ${orderId}`));
  out.push(`${shopConfig.shopName}`);
  out.push("");

  out.push(b("ITEMS"));
  lines.forEach((l, i) => {
    const lineTotal = l.product.price * l.qty;
    out.push(`${i + 1}. ${l.product.name}`);
    out.push(
      `   ${l.qty} x ${currency(l.product.price)} = ${currency(lineTotal)}  (${l.product.unit})`
    );
  });
  out.push("");

  out.push(b("BILL"));
  out.push(`Subtotal: ${currency(totals.subtotal)}`);
  if (shopConfig.gst.enabled) {
    out.push(
      totals.gstIncluded
        ? `GST ${shopConfig.gst.percent}% (already included): ${currency(totals.gstAmount)}`
        : `GST ${shopConfig.gst.percent}%: ${currency(totals.gstAmount)}`
    );
  }
  if (shopConfig.delivery.enabled) {
    out.push(
      totals.deliveryIsFree
        ? "Delivery: FREE"
        : `Delivery: ${currency(totals.deliveryCharge)}`
    );
  }
  out.push(b(`TOTAL: ${currency(totals.grandTotal)}`));
  out.push("");

  out.push(b("CUSTOMER"));
  out.push(`Name: ${customer.name}`);
  out.push(`Phone: ${customer.phone}`);
  if (customer.email.trim()) out.push(`Email: ${customer.email}`);
  out.push(`Address: ${customer.address}`);
  if (customer.note.trim()) out.push(`Note: ${customer.note}`);
  out.push("");
  out.push(`Placed on: ${new Date().toLocaleString("en-IN")}`);
  out.push("Sent from the Utashvi website");

  return out.join("\n");
}

/* ---------------------------------------------------------------
   WhatsApp link with the order already typed in.
   --------------------------------------------------------------- */
export function buildWhatsAppUrl(text: string): string {
  const number = shopConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/* ---------------------------------------------------------------
   Mail app link. Used only when no Web3Forms key is set.
   --------------------------------------------------------------- */
export function buildMailtoUrl(orderId: string, text: string): string {
  const subject = encodeURIComponent(`New order ${orderId} - ${shopConfig.shopName}`);
  const body = encodeURIComponent(text);
  return `mailto:${shopConfig.orderEmail}?subject=${subject}&body=${body}`;
}

export type EmailResult =
  | { status: "sent" }
  | { status: "mailto"; url: string }
  | { status: "failed"; reason: string };

/* ---------------------------------------------------------------
   Send the order to your email.
   With a Web3Forms key  -> the order is emailed straight away.
   Without a key         -> we hand back a mailto link to open instead.
   --------------------------------------------------------------- */
export async function sendOrderEmail(
  orderId: string,
  plainText: string,
  customer: CustomerDetails,
  totals: OrderTotals
): Promise<EmailResult> {
  const key = shopConfig.web3FormsKey.trim();
  if (!key) {
    return { status: "mailto", url: buildMailtoUrl(orderId, plainText) };
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: key,
        subject: `New order ${orderId} - ${currency(totals.grandTotal)}`,
        from_name: shopConfig.shopName,
        order_id: orderId,
        customer_name: customer.name,
        customer_phone: customer.phone,
        customer_email: customer.email || "not given",
        delivery_address: customer.address,
        note: customer.note || "none",
        order_total: currency(totals.grandTotal),
        full_order: plainText,
      }),
    });
    const data: unknown = await res.json().catch(() => null);
    const ok =
      res.ok &&
      !!data &&
      typeof data === "object" &&
      (data as { success?: boolean }).success === true;
    if (ok) return { status: "sent" };
    const msg =
      (data && typeof data === "object" && (data as { message?: string }).message) ||
      `server said ${res.status}`;
    return { status: "failed", reason: String(msg) };
  } catch {
    return { status: "failed", reason: "no internet or the request was blocked" };
  }
}

/* ---------------------------------------------------------------
   Simple checks before the order can be placed.
   requireEmail is true when the customer chose email instead of
   WhatsApp, because then we need a way to write back to them.
   --------------------------------------------------------------- */
export function validateCustomer(
  c: CustomerDetails,
  requireEmail = false
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (c.name.trim().length < 2) errors.name = "Please enter your name";

  const digits = c.phone.replace(/\D/g, "");
  if (digits.length < 10) {
    errors.phone = "Please enter a 10 digit mobile number";
  }

  if (c.address.trim().length < 10) {
    errors.address = "Please enter the full delivery address";
  }

  const email = c.email.trim();
  if (requireEmail && !email) {
    errors.email = "Please enter your email so we can reply to you";
  } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "This email does not look right";
  }
  return errors;
}
