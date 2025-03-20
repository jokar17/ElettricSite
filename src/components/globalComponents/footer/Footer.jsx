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
} from "@chakra-ui/react";
import { CiMenuBurger } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import logo from "./../../../../../../logo.jpg";

const CustomLink = ({ children, ...props }) => {
  return (
    <Link fontSize="sm" _hover={{ textDecoration: "underline" }} {...props}>
      {children}
    </Link>
  );
};

const Footer = () => {
  return (
    <Box p={{ base: 5, md: 8 }} maxW="7xl" marginInline="auto">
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
            Build fully functional accessible web applications faster than ever
          </Text>
        </Box>

        <HStack
          spacing={4}
          display={{ base: "none", sm: "flex" }}
          justifyContent={{ sm: "space-evenly", md: "space-between" }}
        >
          <FooterSection title="Naviga">
            <CustomLink href="#">Home</CustomLink>
            <CustomLink href="#">chi siamo</CustomLink>
            <CustomLink href="#">servizi</CustomLink>
            <CustomLink href="#">contatti</CustomLink>
          </FooterSection>

          <FooterSection title="contatti">
            <CustomLink href="#">Telefono: +39 333 444 5577</CustomLink>
            <CustomLink href="#">Email: futurelettra@gmail.com</CustomLink>
            <CustomLink href="#">
              dove trovarci: Via Delle Industrie 10,
              <br /> 21040 Torba di Gornate (VA)
            </CustomLink>
          </FooterSection>
        </HStack>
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
            href="https://github.com/MA-Ahmad"
            textDecoration="underline"
            _hover={{ textDecoration: "underline" }}
            isExternal
          >
            Muhammad Ahmad
          </Link>
        </Text>
        <Stack spacing={2} direction={{ base: "column", md: "row" }}>
          <Button
            as={Link}
            href="https://github.com/your-repo"
            rounded="md"
            colorScheme="gray"
          >
            <Icon>
              <IoMdClose />
            </Icon>
            GitHub Discussions
          </Button>
          <Button
            as={Link}
            href="https://discord.com/your-server"
            rounded="md"
            color="white"
            bg="purple.500"
            _hover={{ bg: "purple.600" }}
          >
            <Icon>
              <IoMdClose />
            </Icon>
            Discord Community
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

const FooterSection = ({ title, children }) => {
  return (
    <VStack spacing={4} alignItems="flex-start">
      <Text fontSize="md" fontWeight="bold">
        {title}
      </Text>
      <VStack spacing={2} alignItems="flex-start" color="gray.500">
        {children}
      </VStack>
    </VStack>
  );
};

export default Footer;
