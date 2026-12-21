import { Box, Container, Typography } from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import { shopConfig } from "../../../shop/shopConfig";

const steps = [
  {
    icon: <ShoppingCartOutlinedIcon sx={{ fontSize: 30, color: "#000" }} />,
    title: "1. Add to cart",
    text: "Pick your items and quantity from the store.",
  },
  {
    icon: <WhatsAppIcon sx={{ fontSize: 30, color: "#000" }} />,
    title: "2. Send it your way",
    text: "One tap on WhatsApp, or send it by email if you prefer. Your choice.",
  },
  {
    icon: <BoltIcon sx={{ fontSize: 30, color: "#000" }} />,
    title: "3. We confirm",
    text: "We confirm the rate and the delivery time on WhatsApp.",
  },
  {
    icon: <LocalShippingOutlinedIcon sx={{ fontSize: 30, color: "#000" }} />,
    title: `4. Delivered in ${shopConfig.deliveryPromiseHours} hours`,
    text: "Your order reaches your office within a day.",
  },
];

export default function DeliveryPromiseSection() {
  return (
    <>
      {/* ---- The big 24 hour strip ---- */}
      <Box
        sx={{
          width: "100%",
          background: "linear-gradient(135deg, #ffd84d 0%, #ffb300 100%)",
          py: { xs: 3.5, md: 4.5 },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: { xs: 1.5, sm: 2.5 },
              flexWrap: "wrap",
              textAlign: { xs: "center", sm: "left" },
            }}
          >
            <BoltIcon sx={{ fontSize: { xs: 38, sm: 52 }, color: "#000" }} />
            <Box>
              <Typography
                sx={{
                  color: "#000",
                  fontWeight: 900,
                  fontSize: { xs: "22px", sm: "32px", md: "38px" },
                  lineHeight: 1.1,
                  letterSpacing: "-0.5px",
                }}
              >
                Everything delivered within {shopConfig.deliveryPromiseHours} hours
              </Typography>
              <Typography
                sx={{
                  color: "rgba(0,0,0,0.75)",
                  fontWeight: 600,
                  fontSize: { xs: "13.5px", sm: "16px" },
                  mt: 0.5,
                }}
              >
                {shopConfig.deliveryPromiseLong}
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ---- How ordering works ---- */}
      <Box sx={{ width: "100%", backgroundColor: "#000", py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 800,
              fontSize: { xs: "24px", sm: "34px" },
              mb: 3.5,
              textAlign: "center",
            }}
          >
            How ordering works
          </Typography>

          <Box
            sx={{
              display: "grid",
              gap: { xs: 2, sm: 2.5 },
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
            }}
          >
            {steps.map((s) => (
              <Box
                key={s.title}
                sx={{
                  p: 2.5,
                  borderRadius: "16px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  backgroundColor: "rgba(255,255,255,0.04)",
                }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: "14px",
                    backgroundColor: "#ffd84d",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 1.8,
                  }}
                >
                  {s.icon}
                </Box>
                <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "16.5px", mb: 0.6 }}>
                  {s.title}
                </Typography>
                <Typography
                  sx={{ color: "rgba(255,255,255,0.62)", fontSize: "14px", lineHeight: 1.5 }}
                >
                  {s.text}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* ---- Government and bulk buyers ---- */}
          <Box
            sx={{
              mt: { xs: 3, md: 4 },
              p: { xs: 2.5, md: 3.5 },
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.15)",
              backgroundColor: "rgba(255,255,255,0.05)",
              display: "flex",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: 2,
              flexDirection: { xs: "column", sm: "row" },
            }}
          >
            <AccountBalanceOutlinedIcon sx={{ fontSize: 42, color: "#ffd84d", flexShrink: 0 }} />
            <Box>
              <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "17px", mb: 0.5 }}>
                Government and bulk supply
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.65)", fontSize: "14.5px", lineHeight: 1.55 }}>
                {shopConfig.bulkNote}
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
}
