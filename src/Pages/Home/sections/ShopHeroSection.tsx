import { useState } from "react";
import { Box, Container, Typography, Button, TextField, InputAdornment } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import BoltIcon from "@mui/icons-material/Bolt";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import { shopConfig, currency } from "../../../shop/shopConfig";
import { totalProductCount } from "../../../shop/products";
import { total99Count } from "../../../shop/products99";

export default function ShopHeroSection() {
  const navigate = useNavigate();
  const [term, setTerm] = useState("");

  const goSearch = () => {
    navigate(term.trim() ? `/shop?q=${encodeURIComponent(term.trim())}` : "/shop");
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        backgroundColor: "#000",
        backgroundImage:
          "radial-gradient(circle at 20% 10%, rgba(255,33,79,0.25) 0%, transparent 45%)," +
          "radial-gradient(circle at 85% 20%, rgba(0,160,255,0.18) 0%, transparent 45%)",
        pt: { xs: 10, sm: 13 },
        pb: { xs: 5, sm: 7 },
      }}
    >
      <Container maxWidth="lg">
        {/* 24 hour promise pill */}
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.8,
            px: 2,
            py: 0.8,
            mb: 2.5,
            borderRadius: "999px",
            backgroundColor: "rgba(255,216,77,0.14)",
            border: "1px solid rgba(255,216,77,0.45)",
          }}
        >
          <BoltIcon sx={{ fontSize: 18, color: "#ffd84d" }} />
          <Typography
            sx={{ color: "#ffd84d", fontWeight: 800, fontSize: { xs: "12.5px", sm: "14px" } }}
          >
            {shopConfig.deliveryPromiseHours} HOUR DELIVERY GUARANTEE
          </Typography>
        </Box>

        <Typography
          sx={{
            color: "#fff",
            fontWeight: 800,
            fontSize: { xs: "32px", sm: "50px", md: "62px" },
            lineHeight: 1.08,
            letterSpacing: "-1px",
            maxWidth: "900px",
          }}
        >
          Order any stationery.
          <br />
          <Box component="span" sx={{ color: "#ffd84d" }}>
            Delivered in {shopConfig.deliveryPromiseHours} hours.
          </Box>
        </Typography>

        <Typography
          sx={{
            color: "rgba(255,255,255,0.7)",
            fontSize: { xs: "15px", sm: "19px" },
            mt: 2.5,
            maxWidth: "720px",
            lineHeight: 1.5,
          }}
        >
          Two stores in one place. {totalProductCount} stationery and office items for
          government offices, schools and companies, plus a {currency(shopConfig.store99.price)}{" "}
          store with {total99Count} household items. Pick what you need and send the order
          to us on WhatsApp, or by email if you prefer.
        </Typography>

        {/* Search straight into the shop */}
        <Box
          sx={{
            display: "flex",
            gap: 1.2,
            mt: 4,
            maxWidth: "620px",
            flexDirection: { xs: "column", sm: "row" },
          }}
        >
          <TextField
            fullWidth
            placeholder="Search A4 paper, register, toner, pen..."
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") goSearch();
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "rgba(255,255,255,0.5)" }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                borderRadius: "14px",
                backgroundColor: "rgba(255,255,255,0.07)",
                "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
                "&:hover fieldset": { borderColor: "rgba(255,255,255,0.4)" },
                "&.Mui-focused fieldset": { borderColor: "#ffd84d" },
              },
              "& input::placeholder": { color: "rgba(255,255,255,0.45)", opacity: 1 },
            }}
          />
          <Button
            onClick={goSearch}
            startIcon={<StorefrontOutlinedIcon />}
            sx={{
              textTransform: "none",
              fontWeight: 800,
              fontSize: "16px",
              borderRadius: "14px",
              px: 3.5,
              py: { xs: 1.3, sm: 1 },
              whiteSpace: "nowrap",
              color: "#000",
              backgroundColor: "#ffd84d",
              "&:hover": { backgroundColor: "#ffcf1f" },
            }}
          >
            Shop now
          </Button>
        </Box>

        {/* The two stores */}
        <Box sx={{ display: "flex", gap: 1.2, mt: 2, flexWrap: "wrap" }}>
          <Button
            onClick={() => navigate("/shop")}
            startIcon={<StorefrontOutlinedIcon />}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              fontSize: "14.5px",
              borderRadius: "12px",
              px: 2.5,
              py: 1,
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.3)",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
            }}
          >
            Stationery Store
          </Button>
          <Button
            onClick={() => navigate("/shop?store=99")}
            startIcon={<SellOutlinedIcon />}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              fontSize: "14.5px",
              borderRadius: "12px",
              px: 2.5,
              py: 1,
              color: "#ffd84d",
              border: "1px solid rgba(255,216,77,0.6)",
              "&:hover": { backgroundColor: "rgba(255,216,77,0.14)" },
            }}
          >
            {shopConfig.store99.name} · Everything {currency(shopConfig.store99.price)}
          </Button>
        </Box>

        {/* Trust row */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 1.2, sm: 2.5 },
            mt: 4,
          }}
        >
          {[
            { icon: <WhatsAppIcon sx={{ fontSize: 18, color: "#25D366" }} />, text: "Order on WhatsApp or by email" },
            { icon: <ReceiptLongOutlinedIcon sx={{ fontSize: 18, color: "#fff" }} />, text: "GST invoice for offices" },
            { icon: <VerifiedOutlinedIcon sx={{ fontSize: 18, color: "#fff" }} />, text: "Bulk and tender supply" },
          ].map((item) => (
            <Box
              key={item.text}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.8,
                color: "rgba(255,255,255,0.75)",
                fontSize: { xs: "12.5px", sm: "14px" },
                fontWeight: 600,
              }}
            >
              {item.icon}
              {item.text}
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
