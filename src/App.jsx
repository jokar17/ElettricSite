import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Button, Container, HStack } from "@chakra-ui/react";
import NavBar from "./components/globalComponents/navbar/Navbar";
import Footer from "./components/globalComponents/footer/Footer";
import Home from "./pages/homepage/Home";

function App() {
  return (
    <>
      <NavBar />
      <Home />
      <Footer />
    </>
  );
}

export default App;
