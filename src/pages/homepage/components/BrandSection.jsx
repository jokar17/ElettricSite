import { Box, Container, Flex } from "@chakra-ui/react";
import brand1 from "../../../assets/dahaua.jpg";
import brand2 from "../../../assets/everfocus.jpg";
import brand3 from "../../../assets/presma.jpg";

export default function () {
  return (
    <Container maxwidth="container.xl">
      <Flex
        wrap="wrap"
        direction={{ base: "column", md: "row" }}
        justify={{ base: "center", md: "space-evenly" }}
        align="center"
        my="16"
      >
        <img src={brand1} alt="brand1" />
        <img src={brand2} alt="brand2" maxwidth="50%" />
        <img src={brand3} alt="brand3" maxwidth="50%" />
      </Flex>
    </Container>
  );
}
