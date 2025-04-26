import { Box, Center, Container, Flex, Text } from "@chakra-ui/react";
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import proget from "../../../assets/progettazione.jpg";
import messa from "../../../assets/messa-in-opera.jpg";
import software from "../../../assets/software.jpg";
import assistenza from "../../../assets/assistenza.jpg";
import consulenza from "../../../assets/consulenza_tecnica.jpg";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./stile.css";

import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

const arraySlide = [
  {
    titolo: "progettazione",
    image: proget,
    descrizione:
      "FUTUR ELETTRA garantisce alla clientela un servizio a 360 gradi, inviando una squadra di tecnici a domicilio",
  },
  {
    titolo: "messa in opera",
    image: messa,
    descrizione:
      "FUTUR ELETTRA garantisce alla clientela un servizio a 360 gradi, inviando una squadra di tecnici a domicilio",
  },
  {
    titolo: "assistenza a 360°",
    image: assistenza,
    descrizione:
      "FUTUR ELETTRA garantisce alla clientela un servizio a 360 gradi, inviando una squadra di tecnici a domicilio",
  },
  {
    titolo: "software",
    image: software,
    descrizione:
      "FUTUR ELETTRA garantisce alla clientela un servizio a 360 gradi, inviando una squadra di tecnici a domicilio",
  },
  {
    titolo: "consulenza",
    image: consulenza,
    descrizione:
      "FUTUR ELETTRA garantisce alla clientela un servizio a 360 gradi, inviando una squadra di tecnici a domicilio",
  },
];

function Slide({ titolo, image, descrizione }) {
  return (
    <>
      <Flex direction="column">
        <img src={image} alt="img" />
        <Text textStyle="2xl" fontWeight="bold" my="4">
          {titolo}
        </Text>
        <Text mx="4">{descrizione}</Text>
      </Flex>
    </>
  );
}

export default function Servizi() {
  return (
    <Container maxW="breakpoint-2xl">
      <Center>
        <Text pt="12" pb="4" textStyle="5xl">
          I nostri servizi
        </Text>
      </Center>
      <div className="body">
        <Swiper
          slidesPerView={3}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: true,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Pagination, Navigation, Autoplay]}
          className="swiper"
          breakpoints={{
            // Schermi piccoli (smartphone)
            250: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            // Tablet
            768: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            // Desktop
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
        >
          {arraySlide.map((item) => {
            const { titolo, image, descrizione } = item;
            return (
              <SwiperSlide key={titolo}>
                <Link to={`/servizi/${titolo.replaceAll(" ", "-")}`}>
                  <Slide
                    titolo={titolo}
                    image={image}
                    descrizione={descrizione}
                  />
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </Container>
  );
}
