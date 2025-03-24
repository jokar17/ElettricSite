import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Button, Container, HStack } from "@chakra-ui/react";
import NavBar from "./components/globalComponents/navbar/Navbar";
import Footer from "./components/globalComponents/footer/Footer";
import Home from "./pages/homepage/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { About } from "./pages/aboutUs/About";
import Contatti from "./pages/contatti/Contatti";

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <div>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contatti />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
