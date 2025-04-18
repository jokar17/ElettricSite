import {
  Box,
  Button,
  Heading,
  VStack,
  Text,
  Container,
  Center,
  Flex,
  Link,
} from "@chakra-ui/react";
import { useState } from "react";
import { motion } from "framer-motion";

// Creiamo un componente Box animato con framer-motion
const MotionBox = motion(Box);

export default function NewContatti() {
  // Stato per controllare quale pannello mostra il dettaglio animato
  // Possibili valori: null, "visit" (per il pannello "Vieni a trovarci") oppure "contact" (per il pannello "Contattaci")
  const [activePanel, setActivePanel] = useState("visit");

  // Varianti di animazione per il pannello sinistro: parte da destra e scorre verso la posizione iniziale
  const leftVariants = {
    hidden: { x: "100%" },
    visible: { x: "0%", transition: { duration: 0.5 } },
  };

  // Varianti di animazione per il pannello destro: parte da sinistra e scorre verso la posizione iniziale
  const rightVariants = {
    hidden: { x: "-100%" },
    visible: { x: "0%", transition: { duration: 0.5 } },
  };

  return (
    <Container maxW="container.lg" py={10}>
      <Flex direction="row" gap={4} borderWidth="1px" borderRadius="md" p={12}>
        {/* Pannello Sinistro */}
        <Box flex="1">
          {activePanel === "visit" ? (
            <MotionBox
              variants={leftVariants}
              initial="hidden"
              animate="visible"
            >
              <VStack spacing={2} align="start" justify="center">
                <Text>
                  <strong>Indirizzo:</strong> Via Roma, 123, Milano, Italia
                </Text>
                <Text>
                  <strong>Email:</strong> sito@email.com
                </Text>
                <Text>
                  <strong>Telefono:</strong> +39 0123 456789
                </Text>
                <Text>
                  <strong>Orari:</strong> Lun-Ven 9:00 - 18:00
                </Text>
              </VStack>
            </MotionBox>
          ) : (
            <Center flexDirection="column" h="100%">
              <Heading size="md">Vieni a trovarci</Heading>
              <Button
                mt={4}
                colorScheme="teal"
                onClick={() => setActivePanel("visit")}
              >
                Scopri di più
              </Button>
            </Center>
          )}
        </Box>

        {/* Pannello Destro */}
        <Box flex="1">
          {activePanel === "contact" ? (
            <MotionBox
              variants={rightVariants}
              initial="hidden"
              animate="visible"
            >
              <VStack spacing={4}>
                <Button
                  as="a"
                  colorScheme="green"
                  href="https://wa.me/39123456789"
                  target="_blank"
                  width="full"
                >
                  Chatta su WhatsApp
                </Button>
                <Button
                  as="a"
                  colorScheme="blue"
                  href="mailto:tuaemail@dominio.com"
                  target="_blank"
                  width="full"
                >
                  Scrivici via mail
                </Button>
                <Link mt={4} href="tel:+390123456789">
                  <strong>Telefono:</strong> +39 0123 456789
                </Link>
              </VStack>
            </MotionBox>
          ) : (
            <Center flexDirection="column-reverse" h="100%">
              <Heading size="md">Contattaci</Heading>
              <Button
                mt={4}
                colorScheme="teal"
                onClick={() => setActivePanel("contact")}
              >
                Scopri di più
              </Button>
            </Center>
          )}
        </Box>
      </Flex>
    </Container>
  );
}
