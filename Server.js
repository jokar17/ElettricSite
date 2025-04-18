import bodyParser from "body-parser";
import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Looking to send emails in production? Check out our Email API/SMTP product!
var transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: "6e213613f81988",
    pass: "3bf21980211eb6",
  },
});

app.get("/", (req, res) => {
  res.send("Server attivo e funzionante!");
});

app.post("/api/send", (req, res) => {
  const { name, email, phone, oggetto, notes } = req.body;

  const mailOptions = {
    from: email,
    to: "jokarmunir@outlook.it",
    subject: oggetto,
    text: `Hai ricevuto un nuovo messaggio dal sito \n\nNome: ${name}\nEmail: ${email}\n\nMessaggio:\n${notes}`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("errore invio della mail: ", error);
      return res.status(500).send("errore nell'invio della mail.");
    }
    console.log("messaggio inviato: %s", info.response);
    res.send("Email inviata con successo");
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`server in ascolto sulla porta ${PORT}`);
});
