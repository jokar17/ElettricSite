import {
  Box,
  Button,
  Heading,
  VStack,
  Text,
  Flex,
  Link,
  useBreakpointValue,
} from "@chakra-ui/react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const MotionBox = motion.create(Box);

export default function NewContatti() {
  const [activePanel, setActivePanel] = useState("visit");
  const flexDirection = useBreakpointValue({ base: "column", md: "column" }); // verticale ovunque

  const fadeVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: "easeIn" } },
  };

  const buttonBaseStyle = {
    variant: "outline",
    width: { base: "100%", md: "50%" },
    transition: "all 0.2s ease-in-out",
  };

  return (
    <Flex
      direction={flexDirection}
      justify="center"
      align="center"
      borderWidth="1px"
      borderRadius="lg"
      p={{ base: 6, md: 12 }}
      my={8}
      minHeight="300px"
    >
      <Box
        w={{ base: "100%", sm: "90%", md: "500px" }}
        textAlign="center"
        position="relative"
        minH="280px"
      >
        <AnimatePresence mode="wait">
          <MotionBox
            key={activePanel}
            variants={fadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            position="absolute"
            top="0"
            left="0"
            width="100%"
          >
            {activePanel === "visit" ? (
              <VStack spacing={4}>
                <Heading size="md">Vieni a trovarci</Heading>
                <Text>
                  <strong>Indirizzo:</strong> Via Roma, 123, Milano
                </Text>
                <Text>
                  <strong>Email:</strong> sito@email.com
                </Text>
                <Text>
                  <strong>Telefono:</strong>
                  <Link href="tel:+390123456789"> +39 0123 456789</Link>
                </Text>
                <Text>
                  <strong>Orari:</strong> Lun-Ven 9:00 - 18:00
                </Text>
                <Button
                  width={"100%"}
                  mt={4}
                  colorScheme="teal"
                  variant="outline"
                  onClick={() => setActivePanel("contact")}
                >
                  Contattaci
                </Button>
              </VStack>
            ) : (
              <VStack spacing={4}>
                <Heading size="md">Contattaci</Heading>
                <Button
                  as="a"
                  href="https://wa.me/39123456789"
                  target="_blank"
                  {...buttonBaseStyle}
                  _hover={{
                    bg: "green.500",
                    color: "white",
                    borderColor: "green.500",
                  }}
                >
                  Chatta su WhatsApp
                </Button>
                <Button
                  as="a"
                  href="mailto:tuaemail@dominio.com"
                  target="_blank"
                  {...buttonBaseStyle}
                  _hover={{
                    bg: "blue.500",
                    color: "white",
                    borderColor: "blue.500",
                  }}
                >
                  Scrivici via mail
                </Button>

                <Button
                  width={"100%"}
                  mt={4}
                  variant="outline"
                  onClick={() => setActivePanel("visit")}
                >
                  Vieni a trovarci
                </Button>
              </VStack>
            )}
          </MotionBox>
        </AnimatePresence>
      </Box>
    </Flex>
  );
}
