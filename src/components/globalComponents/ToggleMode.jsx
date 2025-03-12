"use client";

import { Button } from "@chakra-ui/react";
import { useColorMode } from "@/components/ui/color-mode";

export default function ToggleMode() {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Button variant="outline" onClick={toggleColorMode}>
      {colorMode === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
    </Button>
  );
}
