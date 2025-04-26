import { Box } from "@chakra-ui/react";
import HeroSection from "./components/HeroSection";
import BrandSection from "./components/BrandSection";
import Servizi from "./components/Servizi";
import Trust from "./components/Trust";
import Interventi from "./components/Interventi";
import Contattaci from "./components/Contattaci";
import HeroProva from "./components/HeroProva";

export default function Home() {
  return (
    <Box>
      <HeroProva />
      <BrandSection />
      <Servizi />
      <Trust />
      <Interventi />
      <Contattaci />
    </Box>
  );
}
