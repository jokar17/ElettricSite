import { Box, Button, Image, Text } from "@chakra-ui/react";
import serviziData from "./serviziData";
import { Link, useParams } from "react-router-dom";

export default function PaginaServizio() {
  const { slug } = useParams();
  const servizio = serviziData.find((s) => s.slug === slug);

  if (!servizio) return <Text>Servizio non trovato.</Text>;

  return (
    <Box p={8}>
      <Image src={servizio.image} alt={servizio.titolo} />
      <Text fontSize="3xl" fontWeight="bold" mt={4}>
        {servizio.titolo}
      </Text>
      <Text mt={4} whiteSpace="pre-line">
        {servizio.descrizione}
      </Text>
      <Box mt={6}>
        <Link to={servizio.cta.link}>
          <Button colorScheme="blue">{servizio.cta.testo}</Button>
        </Link>
      </Box>
    </Box>
  );
}
