import * as React from "react";

// 1. import `ChakraProvider` component
import { ChakraProvider } from "@chakra-ui/react";

// 2. build your theme and config
const theme = {
  // ... your system-ui theme
  config: {
    useSystemColorMode: false, // or true
    initialColorMode: "light", // or "dark"
    cssVarPrefix: "chakra", // any string
  },
};

// 3. Use at the root of your app
export function provider({ children }) {
  return <ChakraProvider theme={theme}>{children}</ChakraProvider>;
}
