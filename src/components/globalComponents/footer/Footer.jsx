import {
  Box,
  Stack,
  HStack,
  VStack,
  Link,
  Image,
  Text,
  Button,
  Icon,
  Container,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { CiMenuBurger } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import logo from "./../../../../../../logo.jpg";

const CustomLink = ({ children, to, ...props }) => {
  return (
    <RouterLink fontSize="sm" to={to} {...props}>
      {children}
    </RouterLink>
  );
};

const Footer = () => {
  return (
    <Container maxW="container.lg">
      <Box p={{ base: 5, md: 8 }} marginInline="auto">
        <Stack
          spacing={{ base: 8, md: 0 }}
          justifyContent="space-between"
          direction={{ base: "column", md: "row" }}
        >
          <Box maxW="300px">
            <Link href="https://templateskart.com" isExternal>
              <Image w="100px" src={logo} alt="TemplatesKart Logo" />
            </Link>
            <Text mt={2} color="gray.500" fontSize="md">
              Build fully functional accessible web applications faster than
              ever
            </Text>
          </Box>

          <FooterSection title="Naviga">
            <CustomLink to="/">Home</CustomLink>
            <CustomLink to="/about">chi siamo</CustomLink>
            <CustomLink to="/contact">servizi</CustomLink>
            <CustomLink href="#">contatti</CustomLink>
          </FooterSection>

          <FooterSection title="Contatti">
            <CustomLink href="#">Telefono: +39 333 444 5577</CustomLink>
            <CustomLink href="#">Email: futurelettra@gmail.com</CustomLink>
            <CustomLink href="#">
              dove trovarci: Via Delle Industrie 10,
              <br /> 21040 Torba di Gornate (VA)
            </CustomLink>
          </FooterSection>
        </Stack>

        <Box my={4} />

        <Stack
          direction={{ base: "column", md: "row" }}
          spacing={3}
          justifyContent="space-between"
        >
          <Text fontSize="md">
            Built by{" "}
            <Link
              target="_blank"
              href="https://github.com/jokar17"
              textDecoration="underline"
              _hover={{ textDecoration: "underline" }}
              isExternal
            >
              Mounir Jokar
            </Link>
          </Text>
          <Stack spacing={2} direction={{ base: "column", md: "row" }}>
            <Button
              display={{ base: "block", md: "none" }}
              as={Link}
              href="https://github.com/jokar17"
              rounded="md"
              color="white"
              bg="purple.500"
              _hover={{ bg: "purple.600" }}
            >
              <Icon>
                <IoMdClose />
              </Icon>
              Contattaci
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Container>
  );
};

const FooterSection = ({ title, children }) => {
  return (
    <VStack
      spacing={1}
      alignItems="flex-start"
      display={{ base: "none", md: "block" }}
    >
      <Text fontSize="md" fontWeight="bold">
        {title}
      </Text>
      <VStack spacing={1} alignItems="flex-start" color="gray.500">
        {children}
      </VStack>
    </VStack>
  );
};

export default Footer;
