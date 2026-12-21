import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Chip,
  TextField,
  InputAdornment,
  Button,
  Alert,
  Tabs,
  Tab,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import BoltIcon from "@mui/icons-material/Bolt";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import ProductCard from "./sections/ProductCard";
import { products, categories, totalProductCount } from "../../shop/products";
import type { StoreId } from "../../shop/products";
import { categories99, products99, total99Count } from "../../shop/products99";
import { shopConfig, currency } from "../../shop/shopConfig";
import { useCart } from "../../shop/cartContext";

const ALL = "All items";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [store, setStore] = useState<StoreId>("stationery");
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [search, setSearch] = useState("");
  const { totalItems, subtotal, openCart } = useCart();

  const is99 = store === "99";
  const storeCategories = is99 ? categories99 : categories;
  const storeProducts = is99 ? products99 : products;

  // The home page and the header link here with ?store=99, ?category=... or ?q=...
  useEffect(() => {
    const wanted = searchParams.get("store") === "99" ? "99" : "stationery";
    setStore(wanted);

    const cat = searchParams.get("category");
    const list = wanted === "99" ? categories99 : categories;
    setActiveCategory(cat && list.some((c) => c.name === cat) ? cat : ALL);

    const q = searchParams.get("q");
    setSearch(q ?? "");
  }, [searchParams]);

  const switchStore = (next: StoreId) => {
    // Changing tab clears the category and the search, and updates the address
    // bar so the tab can be shared as a link.
    setSearchParams(next === "99" ? { store: "99" } : {}, { replace: true });
  };

  const pickCategory = (name: string) => {
    setActiveCategory(name);
    const params: Record<string, string> = {};
    if (is99) params.store = "99";
    if (name !== ALL) params.category = name;
    setSearchParams(params, { replace: true });
  };

  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return storeProducts.filter((p) => {
      const matchesCategory = activeCategory === ALL || p.category === activeCategory;
      const matchesSearch =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        (p.description ?? "").toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [storeProducts, activeCategory, search]);

  // Reminder shown only while developing, never to a customer.
  const web3KeyMissing = !shopConfig.web3FormsKey;

  return (
    <Box sx={{ width: "100%", backgroundColor: "#000", pb: { xs: 12, md: 8 } }}>
      <Container maxWidth="xl" sx={{ pt: { xs: 10, sm: 12 } }}>
        {import.meta.env.DEV && web3KeyMissing && (
          <Alert severity="warning" sx={{ mb: 3, borderRadius: "12px" }}>
            <strong>Setup left (only shown while developing):</strong> add a free Web3Forms
            key in <code>src/shop/shopConfig.ts</code> so orders reach your email on their
            own. Without it the site only opens the customer's mail app.
          </Alert>
        )}

        {/* ================= THE TWO TABS ================= */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: { xs: 3, md: 4 } }}>
          <Tabs
            value={store}
            onChange={(_, v: StoreId) => switchStore(v)}
            variant="fullWidth"
            sx={{
              width: "100%",
              maxWidth: "560px",
              minHeight: 0,
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.18)",
              backgroundColor: "rgba(255,255,255,0.05)",
              p: 0.6,
              "& .MuiTabs-indicator": { display: "none" },
              "& .MuiTab-root": {
                minHeight: 0,
                py: 1.2,
                borderRadius: "999px",
                textTransform: "none",
                fontWeight: 700,
                fontSize: { xs: "13.5px", sm: "15.5px" },
                color: "rgba(255,255,255,0.65)",
                transition: "all 0.25s ease",
              },
              "& .Mui-selected": {
                color: "#000 !important",
                backgroundColor: "#ffd84d",
              },
            }}
          >
            <Tab
              value="stationery"
              label="Stationery Store"
              icon={<DescriptionOutlinedIcon sx={{ fontSize: 19 }} />}
              iconPosition="start"
            />
            <Tab
              value="99"
              label={`${shopConfig.store99.name} · Everything ${currency(
                shopConfig.store99.price
              )}`}
              icon={<SellOutlinedIcon sx={{ fontSize: 19 }} />}
              iconPosition="start"
            />
          </Tabs>
        </Box>

        {/* ================= HEADING ================= */}
        <Box sx={{ textAlign: "center", mb: { xs: 3.5, md: 4.5 } }}>
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 800,
              fontSize: { xs: "28px", sm: "42px", md: "50px" },
              lineHeight: 1.15,
              mb: 1.5,
            }}
          >
            {is99 ? shopConfig.store99.name : shopConfig.shopName}
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.65)",
              fontSize: { xs: "14.5px", sm: "17px" },
              maxWidth: "640px",
              mx: "auto",
            }}
          >
            {is99 ? shopConfig.store99.tagline : shopConfig.shopTagline}
          </Typography>

          {/* ---- The promise, impossible to miss ---- */}
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              mt: 2.5,
              px: 2.5,
              py: 1.1,
              borderRadius: "999px",
              background: "linear-gradient(135deg, #ffd84d 0%, #ffb300 100%)",
            }}
          >
            <BoltIcon sx={{ fontSize: 20, color: "#000" }} />
            <Typography
              sx={{ color: "#000", fontWeight: 900, fontSize: { xs: "13.5px", sm: "16px" } }}
            >
              {is99
                ? `Every item ${currency(shopConfig.store99.price)} · delivered within ${
                    shopConfig.deliveryPromiseHours
                  } hours`
                : `Every item delivered within ${shopConfig.deliveryPromiseHours} hours`}
            </Typography>
          </Box>
        </Box>

        {/* ================= SEARCH ================= */}
        <Box sx={{ maxWidth: "520px", mx: "auto", mb: 3 }}>
          <TextField
            fullWidth
            size="small"
            placeholder={
              is99
                ? "Search bucket, steel glass, door mat..."
                : "Search for paper, pen, file, register..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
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
                borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.05)",
                "& fieldset": { borderColor: "rgba(255,255,255,0.18)" },
                "&:hover fieldset": { borderColor: "rgba(255,255,255,0.35)" },
                "&.Mui-focused fieldset": { borderColor: "#fff" },
              },
              "& input::placeholder": { color: "rgba(255,255,255,0.45)", opacity: 1 },
            }}
          />
        </Box>

        {/* ================= CATEGORY FILTER ================= */}
        <Box
          sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1, mb: 3.5 }}
        >
          {[{ name: ALL }, ...storeCategories].map((c) => {
            const selected = activeCategory === c.name;
            return (
              <Chip
                key={c.name}
                label={c.name}
                onClick={() => pickCategory(c.name)}
                sx={{
                  fontWeight: 600,
                  fontSize: "13px",
                  px: 0.5,
                  color: selected ? "#000" : "rgba(255,255,255,0.8)",
                  backgroundColor: selected ? "#fff" : "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  "&:hover": {
                    backgroundColor: selected ? "#fff" : "rgba(255,255,255,0.14)",
                  },
                }}
              />
            );
          })}
        </Box>

        {/* ================= COUNT + BULK NOTE ================= */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1.5,
            mb: 2,
          }}
        >
          <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "13.5px" }}>
            Showing {visibleProducts.length} of {is99 ? total99Count : totalProductCount} items
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
            <AccountBalanceOutlinedIcon sx={{ fontSize: 17, color: "#ffd84d" }} />
            <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "13.5px" }}>
              Bulk and government orders welcome. GST invoice given.
            </Typography>
          </Box>
        </Box>

        {/* ================= PRODUCT GRID ================= */}
        {visibleProducts.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "17px", mb: 1 }}>
              Nothing found for "{search}"
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.45)", fontSize: "14px" }}>
              Try another word, or ask us on WhatsApp. We can get items that are not listed.
            </Typography>
          </Box>
        ) : (
          <Box
            sx={{
              display: "grid",
              gap: { xs: 2, sm: 2.5 },
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(3, 1fr)",
                md: "repeat(4, 1fr)",
                lg: "repeat(5, 1fr)",
              },
            }}
          >
            {visibleProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Box>
        )}

        {/* ================= HOW ORDERING WORKS ================= */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: { xs: 1, sm: 2 },
            mt: { xs: 5, md: 7 },
          }}
        >
          {[
            { icon: <ShoppingCartOutlinedIcon sx={{ fontSize: 18 }} />, text: "1. Add items" },
            { icon: <WhatsAppIcon sx={{ fontSize: 18 }} />, text: "2. Send on WhatsApp" },
            { icon: <MailOutlineIcon sx={{ fontSize: 18 }} />, text: "or send by email" },
                        {
              icon: <LocalShippingOutlinedIcon sx={{ fontSize: 18 }} />,
              text: `3. Delivered in ${shopConfig.deliveryPromiseHours} hours`,
            },
          ].map((step) => (
            <Box
              key={step.text}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.8,
                px: 1.6,
                py: 0.8,
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.8)",
                fontSize: { xs: "12px", sm: "13.5px" },
                fontWeight: 600,
              }}
            >
              {step.icon}
              {step.text}
            </Box>
          ))}
        </Box>
      </Container>

      {/* ================= STICKY CART BAR ================= */}
      {totalItems > 0 && (
        <Box
          sx={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 1300,
            px: { xs: 2, sm: 3 },
            py: 1.5,
            backgroundColor: "rgba(0,0,0,0.92)",
            backdropFilter: "blur(10px)",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "15px" }}>
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>
              {currency(subtotal)}
            </Typography>
          </Box>
          <Button
            onClick={openCart}
            startIcon={<ShoppingCartOutlinedIcon />}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              fontSize: "15px",
              borderRadius: "12px",
              px: 3,
              py: 1,
              color: "#000",
              backgroundColor: "#fff",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.85)" },
            }}
          >
            View cart
          </Button>
        </Box>
      )}
    </Box>
  );
}
