const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Configuração do Nodemailer
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false, // adicione esta linha
  },
});

// Receber dados do formulário
app.post('/api/enviar', async (req, res) => {
    const { email, produtoLink, pixKey } = req.body;

    if(!email || !produtoLink || !pixKey) {
        return res.status(400).json({ error: 'Preencha todos os campos' });
    }

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO,
        subject: `Novo pedido de cashback - ${email}`,
        html: `
            <p><strong>E-mail:</strong> ${email}</p>
            <p><strong>Produto:</strong> ${produtoLink}</p>
            <p><strong>Chave Pix:</strong> ${pixKey}</p>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ message: 'Dados enviados com sucesso!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erro ao enviar e-mail' });
    }
});

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
