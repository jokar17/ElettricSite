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
            <Image
              w="100px"
              src="/assets/images/layouts/hero_image.png"
              alt="TemplatesKart Logo"
            />
          </Link>
          <Text mt={2} color="gray.500" fontSize="md">
            Build fully functional accessible web applications faster than ever
          </Text>
        </Box>

        <HStack
          spacing={4}
          display={{ base: "none", sm: "flex" }}
          justifyContent={{ sm: "space-between", md: "normal" }}
        >
          <FooterSection title="About">
            <CustomLink href="#">Contribute</CustomLink>
            <CustomLink href="#">Media assets</CustomLink>
            <CustomLink href="#">Changelog</CustomLink>
            <CustomLink href="#">Releases</CustomLink>
          </FooterSection>

          <FooterSection title="Community">
            <CustomLink href="#">Chat on Discord</CustomLink>
            <CustomLink href="#">Follow on Twitter</CustomLink>
            <CustomLink href="#">Follow on GitHub</CustomLink>
            <CustomLink href="#">GitHub discussions</CustomLink>
          </FooterSection>

          <FooterSection title="Project">
            <CustomLink href="#">TemplatesKart</CustomLink>
            <CustomLink href="#">Documentation</CustomLink>
            <CustomLink href="#">GitHub organization</CustomLink>
            <CustomLink href="#">npm organization</CustomLink>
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
