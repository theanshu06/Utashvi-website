import { useState } from "react";
import {
  Box,
  Drawer,
  Typography,
  IconButton,
  Button,
  TextField,
  Divider,
  Alert,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import BoltIcon from "@mui/icons-material/Bolt";
import { useCart } from "../shop/cartContext";
import { shopConfig, currency } from "../shop/shopConfig";
import { calculateTotals } from "../shop/totals";
import {
  buildOrderText,
  buildWhatsAppUrl,
  makeOrderId,
  sendOrderEmail,
  validateCustomer,
} from "../shop/orderMessage";
import type { CustomerDetails, EmailResult } from "../shop/orderMessage";

/* The customer picks how the order reaches us. Both ways email it to
   us as well, so nothing is lost either way. */
type OrderChannel = "whatsapp" | "email";

const emptyCustomer: CustomerDetails = {
  name: "",
  phone: "",
  address: "",
  email: "",
  note: "",
};

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    color: "#fff",
    borderRadius: "10px",
    backgroundColor: "rgba(255,255,255,0.05)",
    "& fieldset": { borderColor: "rgba(255,255,255,0.18)" },
    "&:hover fieldset": { borderColor: "rgba(255,255,255,0.35)" },
    "&.Mui-focused fieldset": { borderColor: "#fff" },
  },
  "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.6)" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#fff" },
  "& .MuiFormHelperText-root": { color: "#ff8a80" },
};

export default function CartDrawer() {
  const { lines, totalItems, isOpen, closeCart, add, setQty, remove, clear } = useCart();
  const [customer, setCustomer] = useState<CustomerDetails>(emptyCustomer);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState<null | OrderChannel>(null);
  const [placed, setPlaced] = useState<null | {
    orderId: string;
    text: string;
    waUrl: string;
    email: EmailResult;
    popupBlocked: boolean;
    channel: OrderChannel;
  }>(null);
  const [copied, setCopied] = useState(false);

  const totals = calculateTotals(lines);
  const belowMinimum =
    shopConfig.minimumOrderValue > 0 && totals.subtotal < shopConfig.minimumOrderValue;

  const setField = (key: keyof CustomerDetails, value: string) => {
    setCustomer((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handlePlaceOrder = async (channel: OrderChannel) => {
    // When the customer chooses email we ask for their email address,
    // otherwise we would have no way to answer them.
    const found = validateCustomer(customer, channel === "email");
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    if (lines.length === 0 || belowMinimum) return;

    setSending(channel);

    const orderId = makeOrderId();
    const waText = buildOrderText(orderId, lines, totals, customer, true);
    const mailText = buildOrderText(orderId, lines, totals, customer, false);
    const waUrl = buildWhatsAppUrl(waText);

    // Start the email first, but DO NOT await before window.open, or the
    // browser treats the new tab as a popup and blocks it.
    const emailPromise = sendOrderEmail(orderId, mailText, customer, totals);
    const win =
      channel === "whatsapp"
        ? window.open(waUrl, "_blank", "noopener,noreferrer")
        : null;

    const email = await emailPromise;

    // No Web3Forms key: fall back to opening the customer's mail app.
    if (email.status === "mailto") {
      window.location.href = email.url;
    }

    setSending(null);
    setPlaced({
      orderId,
      text: mailText,
      waUrl,
      email,
      popupBlocked: channel === "whatsapp" && !win,
      channel,
    });
  };

  const handleCopy = async () => {
    if (!placed) return;
    try {
      await navigator.clipboard.writeText(placed.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const startNewOrder = () => {
    clear();
    setCustomer(emptyCustomer);
    setPlaced(null);
    closeCart();
  };

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={closeCart}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "100%", sm: "440px" },
            backgroundColor: "#0a0a0a",
            borderLeft: "1px solid rgba(255,255,255,0.12)",
            backgroundImage: "none",
          },
        },
      }}
      sx={{ zIndex: 1500 }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
        {/* ---------- Top bar ---------- */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2.5,
            py: 2,
            borderBottom: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "18px" }}>
            {placed ? "Order placed" : `Your cart (${totalItems})`}
          </Typography>
          <IconButton onClick={closeCart} aria-label="Close cart" sx={{ color: "#fff" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* ---------- Body ---------- */}
        <Box sx={{ flexGrow: 1, overflowY: "auto", px: 2.5, py: 2 }}>
          {placed ? (
            /* ================= AFTER THE ORDER ================= */
            <Box sx={{ textAlign: "center", pt: 2 }}>
              <CheckCircleOutlineIcon sx={{ fontSize: 64, color: "#1db954", mb: 1.5 }} />
              <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "20px", mb: 0.5 }}>
                Thank you, {customer.name.split(" ")[0]}
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.65)", fontSize: "14px", mb: 2 }}>
                Your order number is <strong style={{ color: "#fff" }}>{placed.orderId}</strong>
              </Typography>

              {placed.email.status === "sent" && (
                <Alert severity="success" sx={{ mb: 2, textAlign: "left", borderRadius: "10px" }}>
                  The order has reached our email. We have it safely.
                </Alert>
              )}
              {placed.email.status === "failed" && (
                <Alert
                  severity={placed.channel === "email" ? "error" : "warning"}
                  sx={{ mb: 2, textAlign: "left", borderRadius: "10px" }}
                >
                  The email did not go through ({placed.email.reason}).{" "}
                  {placed.channel === "email"
                    ? "We have not received your order. Please press the green WhatsApp button below, or call us."
                    : "Please send it on WhatsApp with the button below so we do not miss your order."}
                </Alert>
              )}
              {placed.popupBlocked && (
                <Alert severity="info" sx={{ mb: 2, textAlign: "left", borderRadius: "10px" }}>
                  WhatsApp did not open by itself. Please press the green button below.
                </Alert>
              )}

              <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "13.5px", mb: 2.5 }}>
                {placed.channel === "whatsapp"
                  ? "One last step: press send in WhatsApp so we can confirm straight away."
                  : "We have your order. We will reply on your email, and call you if we need anything."}
              </Typography>

              <Button
                fullWidth
                href={placed.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<WhatsAppIcon />}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: "15px",
                  borderRadius: "12px",
                  py: 1.2,
                  mb: 1.5,
                  color: placed.channel === "whatsapp" ? "#fff" : "#25D366",
                  backgroundColor: placed.channel === "whatsapp" ? "#25D366" : "transparent",
                  border: placed.channel === "whatsapp" ? "none" : "1px solid #25D366",
                  "&:hover": {
                    backgroundColor:
                      placed.channel === "whatsapp" ? "#1da851" : "rgba(37,211,102,0.12)",
                  },
                }}
              >
                {placed.channel === "whatsapp"
                  ? "Open WhatsApp and send"
                  : "Send on WhatsApp too (not needed)"}
              </Button>

              <Button
                fullWidth
                onClick={handleCopy}
                startIcon={<ContentCopyIcon />}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: "12px",
                  py: 1,
                  mb: 1.5,
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
              >
                {copied ? "Order copied" : "Copy the order text"}
              </Button>

              <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "12.5px", mb: 2 }}>
                {shopConfig.payNote}
              </Typography>

              <Button
                onClick={startNewOrder}
                sx={{ textTransform: "none", color: "rgba(255,255,255,0.7)" }}
              >
                Start a new order
              </Button>
            </Box>
          ) : lines.length === 0 ? (
            /* ================= EMPTY CART ================= */
            <Box sx={{ textAlign: "center", pt: 8 }}>
              <ShoppingCartOutlinedIcon
                sx={{ fontSize: 64, color: "rgba(255,255,255,0.2)", mb: 2 }}
              />
              <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: "17px", mb: 0.5 }}>
                Your cart is empty
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>
                Add the items you need and send the order to us.
              </Typography>
            </Box>
          ) : (
            /* ================= CART + FORM ================= */
            <>
              {lines.map((line) => (
                <Box
                  key={line.product.id}
                  sx={{
                    display: "flex",
                    gap: 1.5,
                    py: 1.5,
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography
                      sx={{ color: "#fff", fontSize: "14.5px", fontWeight: 600, lineHeight: 1.3 }}
                    >
                      {line.product.name}
                    </Typography>
                    <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "12.5px" }}>
                      {currency(line.product.price)} / {line.product.unit}
                    </Typography>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          borderRadius: "8px",
                          border: "1px solid rgba(255,255,255,0.2)",
                        }}
                      >
                        <IconButton
                          size="small"
                          aria-label="Reduce quantity"
                          onClick={() => setQty(line.product.id, line.qty - 1)}
                          sx={{ color: "#fff", p: 0.5 }}
                        >
                          <RemoveIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                        <Typography
                          sx={{ color: "#fff", fontSize: "14px", fontWeight: 700, px: 1.2 }}
                        >
                          {line.qty}
                        </Typography>
                        <IconButton
                          size="small"
                          aria-label="Increase quantity"
                          onClick={() => add(line.product.id)}
                          sx={{ color: "#fff", p: 0.5 }}
                        >
                          <AddIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Box>
                      <IconButton
                        size="small"
                        aria-label={`Remove ${line.product.name}`}
                        onClick={() => remove(line.product.id)}
                        sx={{ color: "rgba(255,255,255,0.5)" }}
                      >
                        <DeleteOutlineIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Box>
                  </Box>

                  <Typography
                    sx={{ color: "#fff", fontSize: "15px", fontWeight: 700, whiteSpace: "nowrap" }}
                  >
                    {currency(line.product.price * line.qty)}
                  </Typography>
                </Box>
              ))}

              {/* ---------- Bill ---------- */}
              <Box sx={{ py: 2 }}>
                <Row label="Subtotal" value={currency(totals.subtotal)} />
                {shopConfig.gst.enabled && (
                  <Row
                    label={
                      totals.gstIncluded
                        ? `GST ${shopConfig.gst.percent}% (included)`
                        : `GST ${shopConfig.gst.percent}%`
                    }
                    value={currency(totals.gstAmount)}
                  />
                )}
                {shopConfig.delivery.enabled && (
                  <Row
                    label="Delivery"
                    value={totals.deliveryIsFree ? "FREE" : currency(totals.deliveryCharge)}
                  />
                )}
                <Divider sx={{ my: 1.2, borderColor: "rgba(255,255,255,0.12)" }} />
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "16px" }}>
                    Total
                  </Typography>
                  <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "18px" }}>
                    {currency(totals.grandTotal)}
                  </Typography>
                </Box>
              </Box>

              {belowMinimum && (
                <Alert severity="info" sx={{ mb: 2, borderRadius: "10px" }}>
                  Smallest order is {currency(shopConfig.minimumOrderValue)}. Please add{" "}
                  {currency(shopConfig.minimumOrderValue - totals.subtotal)} more.
                </Alert>
              )}

              {/* ---------- Customer details ---------- */}
              <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "16px", mb: 1.5 }}>
                Your details
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <TextField
                  label="Full name"
                  size="small"
                  value={customer.name}
                  onChange={(e) => setField("name", e.target.value)}
                  error={Boolean(errors.name)}
                  helperText={errors.name}
                  sx={fieldSx}
                />
                <TextField
                  label="WhatsApp / mobile number"
                  size="small"
                  inputMode="tel"
                  value={customer.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  error={Boolean(errors.phone)}
                  helperText={errors.phone}
                  sx={fieldSx}
                />
                <TextField
                  label="Email (optional)"
                  size="small"
                  value={customer.email}
                  onChange={(e) => setField("email", e.target.value)}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                  sx={fieldSx}
                />
                <TextField
                  label="Delivery address"
                  size="small"
                  multiline
                  minRows={2}
                  value={customer.address}
                  onChange={(e) => setField("address", e.target.value)}
                  error={Boolean(errors.address)}
                  helperText={errors.address}
                  sx={fieldSx}
                />
                <TextField
                  label="Anything else? (optional)"
                  size="small"
                  multiline
                  minRows={2}
                  placeholder="Brand you want, printer model, delivery time..."
                  value={customer.note}
                  onChange={(e) => setField("note", e.target.value)}
                  sx={fieldSx}
                />
              </Box>
            </>
          )}
        </Box>

        {/* ---------- Bottom button ---------- */}
        {!placed && lines.length > 0 && (
          <Box
            sx={{
              px: 2.5,
              py: 2,
              borderTop: "1px solid rgba(255,255,255,0.12)",
              backgroundColor: "#0a0a0a",
            }}
          >
            <Typography
              sx={{
                color: "rgba(255,255,255,0.55)",
                fontSize: "12.5px",
                textAlign: "center",
                mb: 1.2,
              }}
            >
              How would you like to send your order?
            </Typography>

            {/* ---- Way 1: WhatsApp ---- */}
            <Button
              fullWidth
              onClick={() => handlePlaceOrder("whatsapp")}
              disabled={sending !== null || belowMinimum}
              startIcon={
                sending === "whatsapp" ? (
                  <CircularProgress size={18} sx={{ color: "#fff" }} />
                ) : (
                  <WhatsAppIcon />
                )
              }
              sx={{
                textTransform: "none",
                fontWeight: 700,
                fontSize: "16px",
                borderRadius: "12px",
                py: 1.3,
                color: "#fff",
                backgroundColor: "#25D366",
                "&:hover": { backgroundColor: "#1da851" },
                "&.Mui-disabled": {
                  backgroundColor: "rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.4)",
                },
              }}
            >
              {sending === "whatsapp"
                ? "Sending your order..."
                : `Send on WhatsApp  ${currency(totals.grandTotal)}`}
            </Button>

            {/* ---- Way 2: email only, no WhatsApp ---- */}
            <Button
              fullWidth
              onClick={() => handlePlaceOrder("email")}
              disabled={sending !== null || belowMinimum}
              startIcon={
                sending === "email" ? (
                  <CircularProgress size={18} sx={{ color: "#fff" }} />
                ) : (
                  <MailOutlineIcon />
                )
              }
              sx={{
                textTransform: "none",
                fontWeight: 700,
                fontSize: "15px",
                borderRadius: "12px",
                py: 1.1,
                mt: 1.2,
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.35)",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                "&.Mui-disabled": {
                  borderColor: "rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.4)",
                },
              }}
            >
              {sending === "email" ? "Sending your order..." : "Send by email instead"}
            </Button>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.5,
                mt: 1.4,
              }}
            >
              <BoltIcon sx={{ fontSize: 15, color: "#ffd84d" }} />
              <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "12px" }}>
                Either way we get your order. Delivered within 24 hours.
              </Typography>
            </Box>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.7 }}>
      <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>{label}</Typography>
      <Typography sx={{ color: "rgba(255,255,255,0.9)", fontSize: "14px" }}>{value}</Typography>
    </Box>
  );
}
