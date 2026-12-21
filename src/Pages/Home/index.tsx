// Main Home Page
// The store is now the main part of this page. The marketing sections
// (about, testimonials, team) sit below the shopping sections.
//
// The old marketing hero is still saved in ./sections/HeroSection.tsx and
// the old "store coming soon" box in ./sections/StoreComingSoonSection.tsx
// if you ever want them back.
import { Box } from '@mui/material';
import ShopHeroSection from './sections/ShopHeroSection';
import CategoryTilesSection from './sections/CategoryTilesSection';
import FeaturedProductsSection from './sections/FeaturedProductsSection';
import Store99Section from './sections/Store99Section';
import DeliveryPromiseSection from './sections/DeliveryPromiseSection';
import AboutSection from './sections/AboutSection';
import TestimonialSection from './sections/TestimonialSection';
import TeamSection from './sections/TeamSection';

function Home() {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#000000',
        marginBottom: 0,
        paddingBottom: 0,
      }}
    >
      {/* ---------- THE STORE ---------- */}
      <ShopHeroSection />
      <CategoryTilesSection />
      <FeaturedProductsSection />
      <Store99Section />
      <DeliveryPromiseSection />

      {/* ---------- THE COMPANY ---------- */}
      <AboutSection />
      <TestimonialSection />
      <TeamSection />
    </Box>
  );
}

export default Home;
