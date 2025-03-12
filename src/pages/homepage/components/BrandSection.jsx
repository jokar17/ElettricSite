import { Box, Flex } from "@chakra-ui/react";
import brand1 from "../../../../../../logo partners/dahaua.jpg";
import brand2 from "../../../../../../logo partners/everfocus.jpg";
import brand3 from "../../../../../../logo partners/presma.jpg";

export default function () {
  return (
    <Flex justify="space-evenly" my="16">
      <img src={brand1} alt="brand1" />
      <img src={brand2} alt="brand2" />
      <img src={brand3} alt="brand3" />
    </Flex>
  );
}
