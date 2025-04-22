import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  Input,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import { useState } from "react";
import * as yup from "yup";
import ContattiHead from "./components/ContattiHead";
import { Toaster, toaster } from "@/components/ui/toaster";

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
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setLoading(true);
    try {
      await schema.validate(
        { name: nome, email, phone, oggetto, notes: note },
        { abortEarly: false }
      );
      setErrors({});

      const response = await fetch("http://localhost:3001/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nome,
          email: email,
          phone: phone,
          oggetto: oggetto,
          notes: note,
        }),
      });

      if (response.ok) {
        setSuccess("Messaggio inviato con successo!");
        console.log("toast success");

        toaster.create({
          title: "Messaggio inviato.",
          description:
            "Grazie per averci contattato! Ti risponderemo al più presto.",
          type: "success",
          duration: 5000,
          meta: { closable: true },
        });
        // Pulisci i campi
        setNome("");
        setEmail("");
        setPhone("");
        setOggetto("");
        setNote("");
      } else {
        const errorMessage = await response.text();
        throw new Error(
          `Errore dal server (${response.status}): ${errorMessage}`
        );
      }
    } catch (err) {
      const errorObj = {};
      if (err.name === "ValidationError" && err.inner) {
        err.inner.forEach((error) => {
          errorObj[error.path] = error.message;
        });
        setErrors(errorObj);
      } else {
        toaster.create({
          title: "Errore durante l'invio.",
          description: err.message,
          type: "error",
          duration: 5000,
          meta: { closable: true },
        });
        setErrors({ general: err.message });
      }
      console.error("Errore di invio", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      maxWidth="breakpoint-xl"
      py={{ base: 6, md: 10 }}
      px={{ base: 4, md: 8 }}
    >
      {/* 1. Dati aziendali */}
      <ContattiHead />

      {/* 2. Form */}
      <Box
        as="form"
        p={{ base: 4, md: 6 }}
        borderWidth="1px"
        borderRadius="md"
        boxShadow="md"
        onSubmit={submit}
        mb={{ base: 8, md: 10 }}
      >
        <Heading as="h2" size={{ base: "md", md: "lg" }} mb={4}>
          Contattaci
        </Heading>

        <VStack spacing={4} align="stretch">
          {/* Nome */}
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

          {/* Email */}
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

          {/* Telefono */}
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

          {/* Oggetto */}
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

          {/* Messaggio */}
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

        {/* Messaggi di errore/successo */}
        {errors.general && (
          <Text color="red.500" mt={4}>
            Messaggio non inviato. Riprovare più tardi.
          </Text>
        )}

        {Object.keys(errors).length > 0 && !errors.general && (
          <Text color="red.500" mt={4}>
            Alcuni campi non sono validi. Controllali per favore.
          </Text>
        )}

        {success && (
          <Text color="green.500" mt={4}>
            {success}
          </Text>
        )}

        {/* Bottone Invia */}
        <Button
          type="submit"
          colorScheme="blue"
          mt={6}
          isLoading={loading}
          loadingText="Invio in corso..."
          width={{ base: "100%", md: "auto" }}
        >
          Invia
        </Button>
      </Box>

      {/* 3. Mappa */}
      <Box mb={{ base: 8, md: 10 }}>
        <Heading
          as="h2"
          size={{ base: "md", md: "lg" }}
          mb={4}
          textAlign="center"
        >
          Dove Siamo
        </Heading>
        <Box
          boxShadow="sm"
          borderRadius="md"
          overflow="hidden"
          height={{ base: "250px", md: "300px" }}
        >
          <iframe
            title="Posizione Aziendale"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src="https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=Milano,Italia"
          ></iframe>
        </Box>
      </Box>

      <Toaster />
    </Container>
  );
}
