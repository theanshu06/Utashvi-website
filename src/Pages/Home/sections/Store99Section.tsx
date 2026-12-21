import { Box, Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import CleaningServicesOutlinedIcon from "@mui/icons-material/CleaningServicesOutlined";
import Inventory2SharpIcon from "@mui/icons-material/Inventory2Sharp";
import ToysOutlinedIcon from "@mui/icons-material/ToysOutlined";
import CelebrationOutlinedIcon from "@mui/icons-material/CelebrationOutlined";
import ProductCard from "../../Shop/sections/ProductCard";
import { categories99, products99, total99Count } from "../../../shop/products99";
import { shopConfig, currency } from "../../../shop/shopConfig";

const icon = (key: string) => {
  const sx = { fontSize: 28, color: "#000" };
  switch (key) {
    case "plastic":
      return <ShoppingBasketOutlinedIcon sx={sx} />;
    case "kitchen":
      return <RestaurantOutlinedIcon sx={sx} />;
    case "decor":
      return <HomeOutlinedIcon sx={sx} />;
    case "daily":
      return <LocalMallOutlinedIcon sx={sx} />;
    case "cleaning":
      return <CleaningServicesOutlinedIcon sx={sx} />;
    case "storage":
      return <Inventory2SharpIcon sx={sx} />;
    case "toys":
      return <ToysOutlinedIcon sx={sx} />;
    case "festive":
      return <CelebrationOutlinedIcon sx={sx} />;
    default:
      return <SellOutlinedIcon sx={sx} />;
  }
};

/* A few items from the 99 store shown on the home page.
   Change the names to show different ones. */
const PICKS = [
  "Bucket and Mug Set",
  "Steel Glass Set",
  "Wall Clock",
  "Air Tight Container Set",
  "Door Mat",
];

export default function Store99Section() {
  const navigate = useNavigate();
  const goto99 = () => navigate("/shop?store=99");

  const picks = PICKS.map((name) => products99.find((p) => p.name === name)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <Box sx={{ width: "100%", backgroundColor: "#000", pb: { xs: 5, md: 7 } }}>
      {/* ---- Yellow banner ---- */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #ffd84d 0%, #ffb300 100%)",
          py: { xs: 4, md: 5.5 },
          mb: { xs: 4, md: 5 },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 3,
              flexDirection: { xs: "column", md: "row" },
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Box>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.8,
                  px: 1.6,
                  py: 0.5,
                  mb: 1.5,
                  borderRadius: "999px",
                  backgroundColor: "rgba(0,0,0,0.85)",
                }}
              >
                <SellOutlinedIcon sx={{ fontSize: 16, color: "#ffd84d" }} />
                <Typography sx={{ color: "#ffd84d", fontWeight: 800, fontSize: "12.5px" }}>
                  NEW SECTION
                </Typography>
              </Box>

              <Typography
                sx={{
                  color: "#000",
                  fontWeight: 900,
                  fontSize: { xs: "30px", sm: "44px", md: "54px" },
                  lineHeight: 1.05,
                  letterSpacing: "-1px",
                }}
              >
                Everything at {currency(shopConfig.store99.price)}
              </Typography>
              <Typography
                sx={{
                  color: "rgba(0,0,0,0.78)",
                  fontWeight: 600,
                  fontSize: { xs: "14.5px", sm: "17px" },
                  mt: 1,
                  maxWidth: "620px",
                }}
              >
                {total99Count} items. Plastic goods, steel utensils, home decor, cleaning and
                daily needs. One price, no bargaining, delivered in{" "}
                {shopConfig.deliveryPromiseHours} hours.
              </Typography>
            </Box>

            <Button
              onClick={goto99}
              endIcon={<ArrowForwardIcon />}
              sx={{
                textTransform: "none",
                fontWeight: 800,
                fontSize: "16.5px",
                borderRadius: "14px",
                px: 4,
                py: 1.4,
                whiteSpace: "nowrap",
                color: "#ffd84d",
                backgroundColor: "#000",
                "&:hover": { backgroundColor: "#1a1a1a" },
              }}
            >
              Shop the {shopConfig.store99.name}
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="xl">
        {/* ---- 99 store categories ---- */}
        <Box
          sx={{
            display: "grid",
            gap: { xs: 1.5, sm: 2 },
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(4, 1fr)",
              md: "repeat(8, 1fr)",
            },
            mb: { xs: 4, md: 5 },
          }}
        >
          {categories99.map((c) => {
            const count = products99.filter((p) => p.category === c.name).length;
            return (
              <Box
                key={c.name}
                onClick={() => navigate(`/shop?store=99&category=${encodeURIComponent(c.name)}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    navigate(`/shop?store=99&category=${encodeURIComponent(c.name)}`);
                  }
                }}
                sx={{
                  cursor: "pointer",
                  p: 2,
                  borderRadius: "14px",
                  textAlign: "center",
                  backgroundColor: "#ffd84d",
                  transition: "all 0.25s ease",
                  "&:hover": { backgroundColor: "#ffcf1f", transform: "translateY(-4px)" },
                }}
              >
                {icon(c.icon)}
                <Typography
                  sx={{
                    color: "#000",
                    fontWeight: 800,
                    fontSize: { xs: "12.5px", sm: "13px" },
                    mt: 1,
                    lineHeight: 1.25,
                  }}
                >
                  {c.name}
                </Typography>
                <Typography sx={{ color: "rgba(0,0,0,0.6)", fontSize: "11.5px", mt: 0.2 }}>
                  {count} items
                </Typography>
              </Box>
            );
          })}
        </Box>

        {/* ---- A few picks ---- */}
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "flex-start", sm: "flex-end" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            mb: 3,
          }}
        >
          <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: { xs: "22px", sm: "30px" } }}>
            Picks from the {shopConfig.store99.name}
          </Typography>
          <Button
            onClick={goto99}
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
            See all {total99Count} items
          </Button>
        </Box>

        <Box
          sx={{
            display: "grid",
            gap: { xs: 2, sm: 2.5 },
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              md: "repeat(5, 1fr)",
            },
          }}
        >
          {picks.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
