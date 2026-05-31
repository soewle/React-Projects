import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Box, Container, Flex } from "@chakra-ui/react";
import "./index.css";
import App from "./App";
import Main from "./components/ExpenseTrackerApp/components/main";
import Home from "./components/FoodApp/pages/home";
import Details from "./components/FoodApp/pages/details";
import Favorites from "./components/FoodApp/pages/favorites";
import Navbar from "./components/FoodApp/components/navbar";
import { Routes, Route } from "react-router-dom";
import Cart from "./components/ShopApp/pages/Cart";
import Header from "./components/ShopApp/components/header";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/details/:id" element={<Details />} />
      <Route path="/favorites" element={<Favorites />} />
    </Routes> */}
    {/* <Header></Header>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
    </Routes> */}
    {/* <Container bg={"#f8fafd"} maxW={"Container.3xl"} height={"100vh"} p={"0"}>
      <Flex height={"full"}>
        <Box height={"full"} flex={5} w={["20%", "30%", "20%", "50%", "60%"]}>
          <Main />
        </Box>
      </Flex>
    </Container> */}
  </StrictMode>,
);
