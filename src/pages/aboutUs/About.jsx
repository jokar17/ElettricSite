import {
  Box,
  Container,
  Flex,
  Grid,
  Heading,
  Image,
  Stack,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";

export function About() {
  // Determiniamo la direzione del grid in base alla dimensione dello schermo
  const gridTemplate = useBreakpointValue({
    base: "1fr", // per schermi piccoli, una colonna
    md: "repeat(2, 1fr)", // per tablet e desktop, due colonne
  });

  return (
    <>
      {/* Header con background a tutta larghezza */}
      <Box
        w="100%"
        h={["300px", "400px"]}
        bgImage="url('https://placehold.co/1600x400')"
        bgPosition="center"
        bgRepeat="no-repeat"
        bgSize="cover"
        position="relative"
      >
        {/* Overlay semi-trasparente */}
        <Box
          position="absolute"
          top="0"
          left="0"
          w="100%"
          h="100%"
          bg="blackAlpha.600"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Heading color="white" fontSize={["3xl", "5xl"]}>
            Chi Siamo
          </Heading>
        </Box>
      </Box>

      {/* Contenuto principale */}
      <Container maxWidth="container.lg" py={10}>
        <Stack spacing={10}>
          {/* Sezione Presentazione */}
          <Box my="8">
            <Text fontSize="lg" textAlign="justify">
              FUTUR ELETTRA è un’azienda giovane e moderna, inserita nel settore
              dell'automazione, che trasforma idee e progetti in realtà
              concrete. Nasce dall'esperienza nella costruzione di
              apparecchiature per automazione, controllo e gestione robotica, in
              particolare per lo stampaggio delle materie plastiche. Se
              desiderate il meglio in fatto di automazione, noi siamo in grado
              di realizzare soluzioni personalizzate e di alta qualità.
            </Text>
          </Box>

          {/* Sezione Punti di Forza */}
          <Box my="8">
            <Heading as="h2" size="lg" mb={6} textAlign="center">
              I Nostri Punti di Forza
            </Heading>
            <Grid templateColumns={gridTemplate} gap={8}>
              <Box>
                <Image
                  src="https://placehold.co/600x400"
                  alt="Processo di costruzione"
                  borderRadius="md"
                  objectFit="cover"
                />
              </Box>
              <Box>
                <Stack spacing={4}>
                  <Text fontWeight="bold">COSTRUZIONE</Text>
                  <Text textAlign="justify">
                    Una perfetta organizzazione dei cicli produttivi, procedure
                    di approvvigionamento e montaggio garantiscono la
                    realizzazione delle commesse nei tempi previsti e con la
                    massima qualità. Progettiamo e forniamo quadri e impianti
                    chiavi in mano, completi di documentazione e certificazioni.
                  </Text>
                  <Text fontWeight="bold">COLLAUDO & SERVICE</Text>
                  <Text textAlign="justify">
                    Effettuiamo collaudi accurati in base alle normative
                    EN60204-1, con prove funzionali, elettriche e di sicurezza.
                    Inoltre, offriamo un servizio completo di messa in marcia,
                    assistenza post-vendita e retrofit di macchinari.
                  </Text>
                </Stack>
              </Box>
            </Grid>
          </Box>

          {/* Sezione Retrofitting */}
          <Box my="8">
            <Heading as="h2" size="lg" mb={6} textAlign="center">
              Retrofitting
            </Heading>
            <Grid templateColumns={gridTemplate} gap={8} alignItems="center">
              <Box>
                <Stack spacing={4}>
                  <Text textAlign="justify">
                    In un’epoca in cui la produzione e la riduzione dei costi si
                    evolvono, il retrofitting consente di rinnovare macchinari
                    obsoleti. Rigeneriamo strutture metalliche e installiamo
                    componentistica di ultima generazione, offrendo soluzioni
                    complete, dalla sostituzione del sistema di controllo alla
                    revisione completa del bordomacchina.
                  </Text>
                  <Text textAlign="justify">
                    Il nostro intervento permette di ottenere performance
                    elevate a costi contenuti, mantenendo alti standard di
                    qualità e sicurezza.
                  </Text>
                </Stack>
              </Box>
              <Box>
                <Image
                  src="https://placehold.co/600x400"
                  alt="Immagine Retrofitting"
                  borderRadius="md"
                  objectFit="cover"
                />
              </Box>
            </Grid>
          </Box>

          {/* Galleria Immagini */}
          <Box>
            <Heading as="h2" size="lg" mb={6} textAlign="center">
              La Nostra Galleria
            </Heading>
            <Grid
              templateColumns={{
                base: "repeat(1, 1fr)",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              }}
              gap={4}
            >
              <Image
                src="https://placehold.co/400x300"
                alt="Gallery Image 1"
                borderRadius="md"
                objectFit="cover"
              />
              <Image
                src="https://placehold.co/400x300"
                alt="Gallery Image 2"
                borderRadius="md"
                objectFit="cover"
              />
              <Image
                src="https://placehold.co/400x300"
                alt="Gallery Image 3"
                borderRadius="md"
                objectFit="cover"
              />
              <Image
                src="https://placehold.co/400x300"
                alt="Gallery Image 4"
                borderRadius="md"
                objectFit="cover"
              />
              <Image
                src="https://placehold.co/400x300"
                alt="Gallery Image 5"
                borderRadius="md"
                objectFit="cover"
              />
              <Image
                src="https://placehold.co/400x300"
                alt="Gallery Image 6"
                borderRadius="md"
                objectFit="cover"
              />
            </Grid>
          </Box>
        </Stack>
      </Container>
    </>
  );
}
