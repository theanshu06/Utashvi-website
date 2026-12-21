import { useState } from "react";
import { Box, Typography, Button, IconButton, Chip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import CreateOutlinedIcon from "@mui/icons-material/CreateOutlined";
import FolderOpenOutlinedIcon from "@mui/icons-material/FolderOpenOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
import ComputerOutlinedIcon from "@mui/icons-material/ComputerOutlined";
import CleaningServicesOutlinedIcon from "@mui/icons-material/CleaningServicesOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import ChairOutlinedIcon from "@mui/icons-material/ChairOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import BoltIcon from "@mui/icons-material/Bolt";
import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import Inventory2SharpIcon from "@mui/icons-material/Inventory2Sharp";
import ToysOutlinedIcon from "@mui/icons-material/ToysOutlined";
import CelebrationOutlinedIcon from "@mui/icons-material/CelebrationOutlined";
import type { Product } from "../../../shop/products";
import { categories } from "../../../shop/products";
import { categories99 } from "../../../shop/products99";
import { currency } from "../../../shop/shopConfig";
import { useCart } from "../../../shop/cartContext";
import { styleForIcon } from "../../../shop/categoryStyle";

const iconKeyFor = (categoryName: string) =>
  categories.find((c) => c.name === categoryName)?.icon ??
  categories99.find((c) => c.name === categoryName)?.icon;

const iconFor = (categoryName: string, colour: string) => {
  const key = iconKeyFor(categoryName);
  const sx = { fontSize: 56, color: colour };
  switch (key) {
    case "paper":
      return <DescriptionOutlinedIcon sx={sx} />;
    case "notebook":
      return <MenuBookOutlinedIcon sx={sx} />;
    case "pen":
      return <CreateOutlinedIcon sx={sx} />;
    case "folder":
      return <FolderOpenOutlinedIcon sx={sx} />;
    case "office":
      return <BusinessCenterOutlinedIcon sx={sx} />;
    case "printer":
      return <PrintOutlinedIcon sx={sx} />;
    case "computer":
      return <ComputerOutlinedIcon sx={sx} />;
    case "cleaning":
      return <CleaningServicesOutlinedIcon sx={sx} />;
    case "school":
      return <SchoolOutlinedIcon sx={sx} />;
    case "furniture":
      return <ChairOutlinedIcon sx={sx} />;
    case "plastic":
      return <ShoppingBasketOutlinedIcon sx={sx} />;
    case "kitchen":
      return <RestaurantOutlinedIcon sx={sx} />;
    case "decor":
      return <HomeOutlinedIcon sx={sx} />;
    case "daily":
      return <LocalMallOutlinedIcon sx={sx} />;
    case "storage":
      return <Inventory2SharpIcon sx={sx} />;
    case "toys":
      return <ToysOutlinedIcon sx={sx} />;
    case "festive":
      return <CelebrationOutlinedIcon sx={sx} />;
    default:
      return <Inventory2OutlinedIcon sx={sx} />;
  }
};

export default function ProductCard({ product }: { product: Product }) {
  const { qtyOf, add, setQty } = useCart();
  const qty = qtyOf(product.id);
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(product.image) && !imgFailed;
  const tile = styleForIcon(iconKeyFor(product.category));

  const discount =
    product.mrp && product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        borderRadius: "18px",
        border: "1px solid rgba(255,255,255,0.12)",
        backgroundColor: "rgba(255,255,255,0.03)",
        overflow: "hidden",
        transition: "transform 0.25s ease, border-color 0.25s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: "rgba(255,255,255,0.3)",
        },
      }}
    >
      {/* Picture area */}
      <Box
        sx={{
          position: "relative",
          height: 160,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: `linear-gradient(140deg, ${tile.from} 0%, ${tile.to} 100%)`,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {showImage ? (
          <Box
            component="img"
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <>
            {/* A soft glow so the tile does not look flat */}
            <Box
              sx={{
                position: "absolute",
                width: 150,
                height: 150,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${tile.accent}26 0%, transparent 70%)`,
              }}
            />
            {iconFor(product.category, tile.accent)}
          </>
        )}

        {product.store === "99" && (
          <Chip
            label={currency(product.price)}
            size="small"
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              fontWeight: 900,
              fontSize: "12px",
              backgroundColor: "#ffd84d",
              color: "#000",
            }}
          />
        )}

        {discount > 0 && product.inStock && (
          <Chip
            label={`${discount}% off`}
            size="small"
            sx={{
              position: "absolute",
              top: 10,
              left: 10,
              fontWeight: 700,
              fontSize: "11px",
              backgroundColor: "#1db954",
              color: "#fff",
            }}
          />
        )}
        {!product.inStock && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.65)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "14px" }}>
              Out of stock
            </Typography>
          </Box>
        )}
      </Box>

      {/* Details */}
      <Box sx={{ p: 2, display: "flex", flexDirection: "column", flexGrow: 1, gap: 0.5 }}>
        <Typography
          sx={{
            color: "rgba(255,255,255,0.45)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.5px",
            textTransform: "uppercase",
          }}
        >
          {product.category}
        </Typography>

        <Typography
          sx={{
            color: "#fff",
            fontSize: "15px",
            fontWeight: 600,
            lineHeight: 1.35,
            minHeight: "41px",
          }}
        >
          {product.name}
        </Typography>

        <Typography sx={{ color: "rgba(255,255,255,0.55)", fontSize: "12.5px" }}>
          {product.unit}
        </Typography>

        {/* 24 hour delivery promise, shown on every single item */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.4, mt: 0.4 }}>
          <BoltIcon sx={{ fontSize: 14, color: "#ffd84d" }} />
          <Typography sx={{ color: "#ffd84d", fontSize: "11.5px", fontWeight: 700 }}>
            Delivered in 24 hours
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, mt: 1 }}>
          <Typography sx={{ color: "#fff", fontSize: "20px", fontWeight: 700 }}>
            {currency(product.price)}
          </Typography>
          {product.mrp && product.mrp > product.price && (
            <Typography
              sx={{
                color: "rgba(255,255,255,0.4)",
                fontSize: "13px",
                textDecoration: "line-through",
              }}
            >
              {currency(product.mrp)}
            </Typography>
          )}
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Add / quantity */}
        <Box sx={{ mt: 1.5 }}>
          {!product.inStock ? (
            <Button
              fullWidth
              disabled
              sx={{
                textTransform: "none",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.35) !important",
              }}
            >
              Not available
            </Button>
          ) : qty === 0 ? (
            <Button
              fullWidth
              onClick={() => add(product.id)}
              startIcon={<AddIcon />}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                borderRadius: "10px",
                py: 0.9,
                color: "#000",
                backgroundColor: "#fff",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.85)" },
              }}
            >
              Add to cart
            </Button>
          ) : (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.25)",
                px: 0.5,
                py: 0.2,
              }}
            >
              <IconButton
                size="small"
                aria-label={`Remove one ${product.name}`}
                onClick={() => setQty(product.id, qty - 1)}
                sx={{ color: "#fff" }}
              >
                <RemoveIcon fontSize="small" />
              </IconButton>
              <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "15px" }}>
                {qty}
              </Typography>
              <IconButton
                size="small"
                aria-label={`Add one more ${product.name}`}
                onClick={() => add(product.id)}
                sx={{ color: "#fff" }}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
