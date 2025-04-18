import { useEffect, useState } from "react";
import { Box, Flex, Text, Stack, Container } from "@chakra-ui/react";
import { Icon } from "@chakra-ui/react";
import { IoMenu } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import ToggleMode from "./../ToggleMode";

import logo from "./../../../../../../logo.jpg";
import { Link, useLocation } from "react-router-dom";

const Logo = (props) => {
  return (
    <Box {...props}>
      <img src={logo} alt="" />
    </Box>
  );
};

const MenuToggle = ({ toggle, isOpen }) => {
  return (
    <Box display={{ base: "block", md: "none" }} onClick={toggle}>
      {isOpen ? (
        <Icon style={{ fontSize: "24px" }}>
          <IoMdClose color="black" />
        </Icon>
      ) : (
        <Icon style={{ fontSize: "24px" }}>
          <IoMenu color="black" />
        </Icon>
      )}
    </Box>
  );
};

const MenuItem = ({ children, to = "/", ...rest }) => {
  return (
    <Link to={to} {...rest}>
      <Text display="block" color="black" mx={2} fontWeight="500">
        {children}
      </Text>
    </Link>
  );
};

const MenuLinks = ({ isOpen }) => {
  return (
    <Box
      display={{ base: isOpen ? "block" : "none", md: "block" }}
      flexBasis={{ base: "100%", md: "auto" }}
      textStyle={{ base: "lg", lg: "xl" }}
    >
      <Stack
        spacing={8}
        align="center"
        justify={["center", "space-between", "flex-end", "flex-end"]}
        direction={["column", "column", "row", "row"]}
        pt={[4, 4, 0, 0]}
      >
        <MenuItem to="/">Home</MenuItem>
        <MenuItem to="/about">Chi siamo</MenuItem>
        <MenuItem to="/contact">Contatti</MenuItem>
      </Stack>
    </Box>
  );
};

const NavBarContainer = ({ children, ...props }) => {
  return (
    <Flex
      as="nav"
      align="center"
      justify="space-between"
      wrap="wrap"
      w="100%"
      p={8}
      bg={["primary.500", "primary.500", "transparent", "transparent"]}
      color={["white", "white", "primary.700", "primary.700"]}
      {...props}
    >
      {children}
    </Flex>
  );
};

const NavBar = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <Container maxWidth="Container.xl">
      <NavBarContainer {...props}>
        <Logo w="100px" lg={{ w: "300px" }} />
        {/*<ToggleMode />*/}
        <MenuToggle toggle={toggle} isOpen={isOpen} />
        <MenuLinks isOpen={isOpen} />
      </NavBarContainer>
    </Container>
  );
};

export default NavBar;
