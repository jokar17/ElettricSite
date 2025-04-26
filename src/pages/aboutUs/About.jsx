import {
  Box,
  Container,
  Grid,
  Heading,
  Image,
  Stack,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";

export function About() {
  const gridTemplate = useBreakpointValue({
    base: "1fr",
    md: "repeat(2, 1fr)",
  });

  return (
    <>
      {/* Header */}
      <Box
        w="100%"
        h={["300px", "400px"]}
        bgImage="url('https://placehold.co/1600x400')"
        bgPosition="center"
        bgRepeat="no-repeat"
        bgSize="cover"
        position="relative"
      >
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

      {/* Contenuto */}
      <Container maxWidth="breakpoint-2xl" py={10}>
        <Stack spacing={10}>
          {/* Presentazione */}
          <Box my="8">
            <Text fontSize="lg" textAlign="justify">
              FUTUR ELETTRA è un’azienda italiana giovane, radicata nella
              tradizione ma sempre proiettata al futuro. Specializzata in
              automazione industriale, soluzioni di distribuzione energetica e
              impianti di sicurezza, trasforma le tue idee in sistemi
              performanti e su misura. Collaboriamo con grandi imprese e realtà
              private, garantendo la massima affidabilità e un’assistenza
              post-vendita dedicata.
            </Text>
          </Box>

          {/* Punti di Forza */}
          <Box my="8">
            <Heading as="h2" size="lg" mb={6} textAlign="center">
              I Nostri Punti di Forza
            </Heading>
            <Grid templateColumns={gridTemplate} gap={8}>
              <Box>
                <Image
                  src="https://placehold.co/600x400"
                  alt="Distribuzione e Automazione"
                  borderRadius="md"
                  objectFit="cover"
                />
              </Box>
              <Box>
                <Stack spacing={4}>
                  <Text fontWeight="bold">Distribuzione & Automazione</Text>
                  <Text textAlign="justify">
                    Progettiamo e realizziamo sistemi integrati di distribuzione
                    elettrica e automazione per linee produttive, studiati ad
                    hoc per ogni cliente. L’organizzazione puntuale dei
                    processi, unita all’uso di componentistica di prima scelta,
                    assicura efficienza, riduzione dei fermi macchina e rapidità
                    di installazione.
                  </Text>
                  <Text fontWeight="bold">Sicurezza & Antifurti</Text>
                  <Text textAlign="justify">
                    Dalla progettazione all’installazione di impianti di allarme
                    e videosorveglianza, offriamo soluzioni di sicurezza
                    avanzate per aziende e privati. Tecnologie smart, controllo
                    remoto 24/7 e manutenzione programmata ti garantiscono
                    protezione costante e serenità assoluta.
                  </Text>
                </Stack>
              </Box>
            </Grid>
          </Box>

          {/* Retrofitting */}
          <Box my="8">
            <Heading as="h2" size="lg" mb={6} textAlign="center">
              Retrofitting
            </Heading>
            <Grid templateColumns={gridTemplate} gap={8} alignItems="center">
              <Box>
                <Stack spacing={4}>
                  <Text textAlign="justify">
                    Rinnova i tuoi macchinari obsoleti con interventi di
                    retrofitting studiati per prolungarne la vita e aumentarne
                    le prestazioni. Rigeneriamo strutture meccaniche,
                    aggiorniamo sistemi di controllo e integriamo
                    componentistica di ultima generazione, ottenendo risultati
                    da industria 4.0 a costi contenuti.
                  </Text>
                  <Text textAlign="justify">
                    Con FUTUR ELETTRA, investi nel futuro del tuo parco macchine
                    senza sostituire l’intero impianto.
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

          {/* Galleria */}
          <Box>
            <Heading as="h2" size="lg" mb={6} textAlign="center">
              La Nostra Galleria
            </Heading>
            <Text mb={6} textAlign="center">
              Scopri alcune delle nostre realizzazioni: impianti automatizzati,
              quadri di distribuzione, postazioni di controllo, sistemi
              antifurto e molto altro. Ogni immagine racconta la cura dei
              dettagli, la qualità dei materiali e la passione che mettiamo in
              ogni progetto.
            </Text>
            <Grid
              templateColumns={{
                base: "repeat(1, 1fr)",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              }}
              gap={4}
            >
              {[...Array(6)].map((_, i) => (
                <Image
                  key={i}
                  src={`https://placehold.co/400x300`}
                  alt={`Gallery Image ${i + 1}`}
                  borderRadius="md"
                  objectFit="cover"
                />
              ))}
            </Grid>
          </Box>
        </Stack>
      </Container>
    </>
  );
}
