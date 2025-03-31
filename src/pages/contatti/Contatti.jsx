import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  Input,
  Textarea,
  VStack,
  HStack,
} from "@chakra-ui/react";
import { useState } from "react";
import * as yup from "yup";

// Schema di validazione aggiornato (telefono opzionale)
const schema = yup.object().shape({
  name: yup.string().required("Il nome è obbligatorio"),
  email: yup
    .string()
    .email("Inserisci una email valida")
    .required("L'email è obbligatoria"),
  phone: yup
    .string()
    .matches(/^[0-9]{9,15}$/, "Inserisci un numero valido")
    .optional(),
  oggetto: yup.string().required("L'oggetto è obbligatorio"),
  notes: yup
    .string()
    .min(20, "Inserisci almeno 20 caratteri")
    .required("Il messaggio è obbligatorio"),
  createdOn: yup.date().default(() => new Date()),
});

export default function Contatti() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [oggetto, setOggetto] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    try {
      await schema.validate(
        { name: nome, email, phone, oggetto, notes: note },
        { abortEarly: false }
      );
      setErrors({});
      console.log("Validazione riuscita", {
        nome,
        email,
        phone,
        oggetto,
        note,
      });
      // Invia i dati al backend per l'invio dell'email (es. con Nodemailer)
    } catch (err) {
      const errorObj = {};
      err.inner.forEach((error) => {
        errorObj[error.path] = error.message;
      });
      setErrors(errorObj);
      console.log("Errore di validazione", errorObj);
    }
  };

  return (
    <Container maxW="7xl" py={10}>
      {/* 1. Sezione Dati Aziendali e Contatti Rapidi */}
      <Box p={6} borderWidth="1px" borderRadius="md" boxShadow="sm" mb={10}>
        <Heading as="h2" size="lg" mb={4} textAlign="center">
          Dati Aziendali
        </Heading>
        <VStack spacing={2} mb={4} align="start">
          <Text>
            <strong>Indirizzo:</strong> Via Roma, 123, Milano, Italia
          </Text>
          <Text>
            <strong>Email:</strong> sito@email.com
          </Text>
          <Text>
            <strong>Telefono:</strong> +39 0123 456789
          </Text>
          <Text>
            <strong>Orari:</strong> Lun-Ven 9:00 - 18:00
          </Text>
        </VStack>
        <HStack justify="center" spacing={4}>
          <Button
            as="a"
            colorScheme="green"
            href="https://wa.me/39123456789"
            target="_blank"
          >
            Chatta su WhatsApp
          </Button>
          <Button
            as="a"
            colorScheme="blue"
            href="https://t.me/TUO_USERNAME"
            target="_blank"
          >
            Scrivici su Telegram
          </Button>
        </HStack>
      </Box>

      {/* 2. Sezione Form di Contatto */}
      <Box
        as="form"
        p={6}
        borderWidth="1px"
        borderRadius="md"
        boxShadow="md"
        onSubmit={submit}
        mb={10}
      >
        <Heading as="h2" size="lg" mb={4}>
          Contattaci
        </Heading>
        <VStack spacing={4} align="stretch">
          {/* Campo Nome */}
          <Box>
            <Text mb={1}>Nome e Cognome</Text>
            <Input
              name="name"
              value={nome}
              placeholder="Inserisci il tuo nome"
              onChange={(e) => setNome(e.target.value)}
            />
            {errors.name && (
              <Text color="red.500" fontSize="sm">
                {errors.name}
              </Text>
            )}
          </Box>

          {/* Campo Email */}
          <Box>
            <Text mb={1}>Email</Text>
            <Input
              name="email"
              type="email"
              placeholder="me@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && (
              <Text color="red.500" fontSize="sm">
                {errors.email}
              </Text>
            )}
          </Box>

          {/* Campo Telefono */}
          <Box>
            <Text mb={1}>Telefono (opzionale)</Text>
            <Input
              name="phone"
              placeholder="Inserisci il tuo numero"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            {errors.phone && (
              <Text color="red.500" fontSize="sm">
                {errors.phone}
              </Text>
            )}
          </Box>

          {/* Campo Oggetto */}
          <Box>
            <Text mb={1}>Oggetto</Text>
            <Input
              name="oggetto"
              placeholder="Inserisci l'oggetto"
              value={oggetto}
              onChange={(e) => setOggetto(e.target.value)}
            />
            {errors.oggetto && (
              <Text color="red.500" fontSize="sm">
                {errors.oggetto}
              </Text>
            )}
          </Box>

          {/* Campo Messaggio */}
          <Box>
            <Text mb={1}>Messaggio</Text>
            <Textarea
              name="notes"
              placeholder="Inserisci il tuo messaggio"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            {errors.notes && (
              <Text color="red.500" fontSize="sm">
                {errors.notes}
              </Text>
            )}
          </Box>
        </VStack>
        {Object.keys(errors).length > 0 && (
          <Text color="red.500" mt={4}>
            Alcuni campi non sono validi. Controllali per favore.
          </Text>
        )}
        <Button type="submit" colorScheme="blue" mt={6}>
          Invia
        </Button>
      </Box>

      {/* 3. Sezione Mappa */}
      <Box mb={10}>
        <Heading as="h2" size="lg" mb={4} textAlign="center">
          Dove Siamo
        </Heading>
        <Box boxShadow="sm" borderRadius="md" overflow="hidden">
          <iframe
            title="Posizione Aziendale"
            width="100%"
            height="300"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src="https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=Milano,Italia"
          ></iframe>
        </Box>
      </Box>
    </Container>
  );
}
