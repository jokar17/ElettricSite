import { Button, Center, Flex, Text } from "@chakra-ui/react";

export default function Contattaci() {
  return (
    <>
      <Flex direction="column" align="center" my="32">
        <Text textStyle="xl">Contattaci!</Text>
        <Text>
          Contattaci in qualsiasi momento! Verrai ricontattato al più presto per
          rispondere alle tue esigenze con competenza e professionalità.
        </Text>
        <Button mx="32" width={{ base: "full", md: "xs" }} variant="outline">
          Outline
        </Button>
      </Flex>
    </>
  );
}
