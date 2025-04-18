import {
  Button,
  Flex,
  Text,
  VStack,
  Heading,
  Container,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

export default function Contattaci() {
  return (
    <Container maxWidth="container.md" py={16}>
      <Flex direction="column" align="center" textAlign="center">
        <Heading size="xl" mb={4} color="teal.500">
          Contattaci!
        </Heading>
        <Text fontSize="lg" maxWidth="600px" mb={6} color="gray.600">
          Siamo qui per aiutarti! Compila il modulo di contatto o chiamaci, e un
          nostro esperto ti ricontatterà al più presto.
        </Text>
        <Button
          as={Link}
          to={"/contact"}
          colorScheme="teal"
          size="lg"
          px={8}
          py={6}
          fontSize="md"
          fontWeight="bold"
          _hover={{ bg: "teal.600" }}
        >
          Contattaci ora
        </Button>
      </Flex>
    </Container>
  );
}
