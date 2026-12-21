import { Box, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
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
import { categories, products } from "../../../shop/products";

const icon = (key: string) => {
  const sx = { fontSize: 34, color: "#fff" };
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
    default:
      return <Inventory2OutlinedIcon sx={sx} />;
  }
};

export default function CategoryTilesSection() {
  const navigate = useNavigate();

  return (
    <Box sx={{ width: "100%", backgroundColor: "#000", py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        <Typography
          sx={{
            color: "#fff",
            fontWeight: 800,
            fontSize: { xs: "24px", sm: "34px" },
            mb: 1,
          }}
        >
          Shop by category
        </Typography>
        <Typography
          sx={{ color: "rgba(255,255,255,0.6)", fontSize: { xs: "14px", sm: "16px" }, mb: 3.5 }}
        >
          Pick a category and add items to your cart.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gap: { xs: 1.5, sm: 2 },
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              md: "repeat(5, 1fr)",
            },
          }}
        >
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.name).length;
            return (
              <Box
                key={c.name}
                onClick={() => navigate(`/shop?category=${encodeURIComponent(c.name)}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    navigate(`/shop?category=${encodeURIComponent(c.name)}`);
                  }
                }}
                sx={{
                  cursor: "pointer",
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: "16px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  backgroundColor: "rgba(255,255,255,0.04)",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.1)",
                    borderColor: "#ffd84d",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                {icon(c.icon)}
                <Typography
                  sx={{
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: { xs: "13.5px", sm: "15px" },
                    mt: 1.5,
                    lineHeight: 1.3,
                  }}
                >
                  {c.name}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "12.5px", mt: 0.3 }}>
                  {count} items
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
