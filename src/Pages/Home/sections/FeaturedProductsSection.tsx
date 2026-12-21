import { Box, Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ProductCard from "../../Shop/sections/ProductCard";
import { products, totalProductCount } from "../../../shop/products";

/* The items shown on the home page. Change this list to show your
   best selling items. The names must match the names in products.ts */
const FEATURED_NAMES = [
  "A4 Copier Paper 75 GSM",
  "Ball Pen Blue",
  "Hard Bound Register 300 Pages",
  "Box File A4 with Clip",
  "Stapler 24/6 with 1000 Pins",
  "Laser Toner Cartridge (Black)",
  "Whiteboard Marker Set",
  "A4 Paper Full Box",
  "Sticky Notes 3x3 inch",
  "Clear Sheet Protector A4",
];

export default function FeaturedProductsSection() {
  const navigate = useNavigate();
  const featured = FEATURED_NAMES.map((name) =>
    products.find((p) => p.name === name)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <Box sx={{ width: "100%", backgroundColor: "#000", py: { xs: 5, md: 7 } }}>
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "flex-start", sm: "flex-end" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            mb: 3.5,
          }}
        >
          <Box>
            <Typography
              sx={{ color: "#fff", fontWeight: 800, fontSize: { xs: "24px", sm: "34px" }, mb: 0.8 }}
            >
              Most ordered items
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: { xs: "14px", sm: "16px" } }}>
              What offices order from us every week.
            </Typography>
          </Box>
          <Button
            onClick={() => navigate("/shop")}
            endIcon={<ArrowForwardIcon />}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              fontSize: "15px",
              borderRadius: "12px",
              px: 2.5,
              py: 1,
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.3)",
              whiteSpace: "nowrap",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
            }}
          >
            See all {totalProductCount} items
          </Button>
        </Box>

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
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
