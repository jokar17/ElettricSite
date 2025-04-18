import { Box, Button, Center, Flex, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";

export default function Trust() {
  return (
    <>
      <Center>
        <Flex direction="column" align="center" maxWidth="3xl" mx="8">
          <Text textStyle="2xl" my="16">
            Affidati a noi
          </Text>
          <Text textStyle="lg">
            FUTUR ELETTRA Srl è presente dal 2012 nel mercato della Automazione
            Industriale e della Distribuzione di energia elettrica in bassa
            tensione. Ha sede nel complesso industriale di Torba di Gornate in
            Provincia di Varese.
          </Text>
          <Button as={Link} to="/about" size="xl" my="16">
            scropri di più su di noi
          </Button>
        </Flex>
      </Center>
    </>
  );
}
