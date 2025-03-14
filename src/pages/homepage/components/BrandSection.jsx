import { Box, Flex } from "@chakra-ui/react";
import brand1 from "../../../../../../logo partners/dahaua.jpg";
import brand2 from "../../../../../../logo partners/everfocus.jpg";
import brand3 from "../../../../../../logo partners/presma.jpg";

export default function () {
  return (
    <Flex
      direction={{ base: "column", md: "row" }}
      justify={{ base: "center", md: "space-evenly" }}
      align="center"
      my="16"
    >
      <img src={brand1} alt="brand1" width={{ base: "256", md: "512" }} />
      <img src={brand2} alt="brand2" width={{ base: "256", md: "512" }} />
      <img src={brand3} alt="brand3" width={{ base: "256", md: "512" }} />
    </Flex>
  );
}
