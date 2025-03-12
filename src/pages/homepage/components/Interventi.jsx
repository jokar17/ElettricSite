import { Box, Center, Container, Grid, GridItem, Text } from "@chakra-ui/react";

export default function Interventi() {
  return (
    <Container maxWidth="7xl">
      <Center>
        <Text textStyle="xl">Affidati a noi per uno di questi interventi</Text>
      </Center>
      <Grid templateColumns="repeat(3, 1fr)" gap="6">
        <GridItem colSpan={2}>
          <Box bg="gray.200" h="20" />
        </GridItem>
        <GridItem colSpan={1}>
          <Box bg="gray.200" h="20" />
        </GridItem>
        <GridItem colSpan={1}>
          <Box bg="gray.200" h="20" />
        </GridItem>
        <GridItem colSpan={2}>
          <Box bg="gray.200" h="20" />
        </GridItem>
      </Grid>
    </Container>
  );
}
