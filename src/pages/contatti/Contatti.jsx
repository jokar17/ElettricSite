import { Button, Container } from "@chakra-ui/react";
import {
  Field,
  Fieldset,
  For,
  Input,
  NativeSelect,
  Textarea,
} from "@chakra-ui/react";
import { useState } from "react";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Il nome è obbligatorio"),
  email: yup
    .string()
    .email("Inserisci una email valida")
    .required("L'email è obbligatoria"),
  oggetto: yup.string().required("L'oggetto è obbligatorio"),
  notes: yup
    .string()
    .min(20, "inserire almeno 20 caratteri")
    .required("Le note sono obbligatorie"),
  createdOn: yup.date().default(() => new Date()),
});

export default function Contatti() {
  const Form = () => {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [oggetto, setOggetto] = useState("");
    const [note, setNote] = useState("");
    const [errors, setErrors] = useState({});

    const submit = async () => {
      try {
        await schema.validate(
          { name: nome, email: email, oggetto: oggetto, notes: note },
          { abortEarly: false }
        );
        setErrors({});
        console.log("Validazione riuscita", { nome, email, oggetto, note });
        // Eventuale logica per la sottomissione dei dati...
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
      <Fieldset.Root size="lg" invalid>
        <Fieldset.Legend>Contattaci</Fieldset.Legend>
        <Fieldset.Content>
          <Field.Root invalid={!!errors.name}>
            <Field.Label>Nome e cognome</Field.Label>
            <Input
              name="name"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
            {errors.name && <Field.ErrorText>{errors.name}</Field.ErrorText>}
          </Field.Root>
          <Field.Root invalid={!!errors.email}>
            <Field.Label>Email</Field.Label>
            <Input
              name="email"
              placeholder="me@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
            {errors.email && <Field.ErrorText>{errors.email}</Field.ErrorText>}
          </Field.Root>
          <Field.Root invalid={!!errors.oggetto}>
            <Field.Label>Oggetto</Field.Label>
            <Input
              name="oggetto"
              value={oggetto}
              onChange={(e) => {
                setOggetto(e.target.value);
              }}
            />
            {errors.oggetto && (
              <Fieldset.ErrorText>{errors.oggetto}</Fieldset.ErrorText>
            )}
          </Field.Root>

          <Field.Root invalid={!!errors.notes}>
            <Field.Label>Notes</Field.Label>
            <Textarea
              name="notes"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
              }}
            />
            {errors.notes && (
              <Fieldset.ErrorText>{errors.notes}</Fieldset.ErrorText>
            )}
          </Field.Root>
        </Fieldset.Content>
        {Object.keys(errors).length > 0 && (
          <Fieldset.ErrorText>
            Alcuni campi non sono validi. Controllali per favore.
          </Fieldset.ErrorText>
        )}
        <Button type="submit" alignSelf="flex-start" onClick={submit}>
          Submit
        </Button>
      </Fieldset.Root>
    );
  };

  return (
    <>
      <Container maxWidth="7xl">
        <Form />
      </Container>
    </>
  );
}
