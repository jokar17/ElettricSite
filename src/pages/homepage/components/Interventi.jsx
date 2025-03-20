import {
  Box,
  Center,
  Container,
  Grid,
  GridItem,
  Image,
  Text,
  Flex,
} from "@chakra-ui/react";

import foto1 from "../../../../../../prodotti/revisioni-industriali.jpg";
import foto2 from "../../../../../../prodotti/quadri-di-distribuzione.jpg";

export default function Interventi() {
  return (
    <Container maxW="7xl" py={10}>
      <Center mb={6}>
        <Text fontSize="2xl" fontWeight="bold">
          Affidati a noi per uno di questi interventi
        </Text>
      </Center>
      <Grid
        templateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
          lg: "repeat(3, 1fr)",
        }}
        gap={6}
        gridAutoRows="1fr"
      >
        {/* Primo intervento: Immagine e testo */}
        <GridItem
          display={{ base: "none", md: "block" }}
          colSpan={{ base: 1, lg: 1 }}
        >
          <Box h="100%" overflow="hidden">
            <Image
              src={foto1}
              alt="Quadri di distribuzione e automazione"
              rounded="md"
              objectFit="cover"
              w="100%"
              h="100%"
            />
          </Box>
        </GridItem>
        <GridItem colSpan={{ base: 1, lg: 2 }} bg="blue.100" p={4} rounded="md">
          <Flex direction="column" justify="center" align="center" h="100%">
            <Text fontSize="lg" textAlign="center" fontWeight="semibold">
              Quadri di distribuzione e automazione
            </Text>
            <Text textAlign="center" mt={2}>
              Da oltre 20 anni realizziamo quadri elettrici su misura, offrendo
              soluzioni innovative e affidabili che trasformano ogni impianto in
              un modello di efficienza.
            </Text>
          </Flex>
        </GridItem>

        {/* Secondo intervento: Testo e immagine */}
        <GridItem colSpan={{ base: 1, lg: 2 }} bg="blue.100" p={4} rounded="md">
          <Flex direction="column" justify="center" align="center" h="100%">
            <Text fontSize="lg" textAlign="center" fontWeight="semibold">
              Manutenzione e riparazione impianti industriali
            </Text>
            <Text textAlign="center" mt={2}>
              Con un’esperienza pluriennale, offriamo interventi di manutenzione
              e riparazione che assicurano continuità operativa e la massima
              sicurezza dei tuoi impianti.
            </Text>
          </Flex>
        </GridItem>
        <GridItem
          display={{ base: "none", md: "block" }}
          colSpan={{ base: 1, lg: 1 }}
        >
          <Box h="100%" overflow="hidden">
            <Image
              src={foto2}
              alt="Manutenzione e riparazione impianti industriali"
              rounded="md"
              objectFit="cover"
              w="100%"
              h="100%"
            />
          </Box>
        </GridItem>

        {/* Terzo intervento: Immagine e testo */}
        <GridItem
          display={{ base: "none", md: "block" }}
          colSpan={{ base: 1, lg: 1 }}
        >
          <Box h="100%" overflow="hidden">
            <Image
              src={foto2}
              alt="Progettazione impianti elettrici"
              rounded="md"
              objectFit="cover"
              w="100%"
              h="100%"
            />
          </Box>
        </GridItem>
        <GridItem colSpan={{ base: 1, lg: 2 }} bg="blue.100" p={4} rounded="md">
          <Flex direction="column" justify="center" align="center" h="100%">
            <Text fontSize="lg" textAlign="center" fontWeight="semibold">
              Progettazione impianti elettrici
            </Text>
            <Text textAlign="center" mt={2}>
              Progettiamo impianti elettrici con precisione e professionalità,
              sfruttando tecnologie avanzate per soluzioni efficienti e
              personalizzate.
            </Text>
          </Flex>
        </GridItem>

        {/* Quarto intervento: Testo e immagine */}
        <GridItem colSpan={{ base: 1, lg: 2 }} bg="blue.100" p={4} rounded="md">
          <Flex direction="column" justify="center" align="center" h="100%">
            <Text fontSize="lg" textAlign="center" fontWeight="semibold">
              Installazione sistemi di automazione
            </Text>
            <Text textAlign="center" mt={2}>
              La nostra esperienza consolidata garantisce interventi
              impeccabili, elevando gli standard di sicurezza e innovazione in
              ogni installazione.
            </Text>
          </Flex>
        </GridItem>
        <GridItem
          display={{ base: "none", md: "block" }}
          colSpan={{ base: 1, lg: 1 }}
        >
          <Box h="100%" overflow="hidden">
            <Image
              src={foto1}
              alt="Installazione sistemi di automazione"
              rounded="md"
              objectFit="cover"
              w="100%"
              h="100%"
            />
          </Box>
        </GridItem>
      </Grid>
    </Container>
  );
}
