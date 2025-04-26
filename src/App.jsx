import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Button, Container, HStack } from "@chakra-ui/react";
import NavBar from "./components/globalComponents/navbar/Navbar";
import Footer from "./components/globalComponents/footer/Footer";
import Home from "./pages/homepage/Home";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { About } from "./pages/aboutUs/About";
import Contatti from "./pages/contatti/Contatti";
import PaginaServizi from "./pages/servizio/PaginaServizi";

function App() {
  const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
      window.scrollTo({ top: 0 });
    }, [pathname]);
  };

  return (
    <>
      <BrowserRouter>
        <NavBar />
        <div>
          <ScrollToTop />
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contatti />} />
            <Route path="servizi/:slug" element={<PaginaServizi />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
