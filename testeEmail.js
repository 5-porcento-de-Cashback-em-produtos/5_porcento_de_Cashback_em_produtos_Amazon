require("dotenv").config();
const nodemailer = require("nodemailer");

async function enviarEmail() {
  try {
    let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,  // adiciona esta linha
  },
});


    let info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: "Teste de envio",
      text: "Se você recebeu este e-mail, o Node está funcionando corretamente!",
    });

    console.log("✅ E-mail enviado com sucesso:", info.messageId);
  } catch (error) {
    console.error("❌ Erro ao enviar e-mail:", error);
  }
}

enviarEmail();
