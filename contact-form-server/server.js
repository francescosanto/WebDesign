const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Middleware per logging delle richieste
app.use((req, res, next) => {
  console.log(`📥 ${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

app.post('/send', async (req, res) => {
  console.log('📧 Richiesta email ricevuta:', req.body);
  
  const { name, email, subject, message } = req.body;

  // Validazione dei dati
  if (!name || !email || !subject || !message) {
    console.log('❌ Dati mancanti nella richiesta');
    return res.status(400).json({ 
      success: false, 
      error: 'Dati mancanti' 
    });
  }

  console.log('✅ Dati validati, creo il trasportatore...');

  try {
    // Configurazione del trasportatore email
    let transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER || 'fra.santo00@gmail.com',
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    console.log('✅ Trasportatore creato, invio email...');

    // Invia l'email
    const result = await transporter.sendMail({
      from: process.env.GMAIL_USER || 'fra.santo00@gmail.com',
      to: process.env.GMAIL_USER || 'fra.santo00@gmail.com',
      replyTo: email,
      subject: `Nuovo messaggio da ${name} - ${subject}`,
      text: `
Nome: ${name}
Email: ${email}
Oggetto: ${subject}

Messaggio:
${message}
      `,
      html: `
        <h2>Nuovo messaggio dal form di contatto</h2>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Oggetto:</strong> ${subject}</p>
        <p><strong>Messaggio:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `
    });

    console.log('✅ Email inviata con successo:', result.messageId);
    res.json({ success: true, message: 'Email inviata con successo!' });
    
  } catch (err) {
    console.error('❌ Errore nell\'invio email:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Errore nell\'invio dell\'email',
      details: err.message 
    });
  }
});

// Endpoint di test per verificare che il server funzioni
app.get('/test', (req, res) => {
  console.log('🧪 Test endpoint chiamato');
  res.json({ 
    message: 'Server funzionante!', 
    timestamp: new Date().toISOString(),
    env: {
      user: process.env.GMAIL_USER ? 'Configurato' : 'Mancante',
      pass: process.env.GMAIL_APP_PASSWORD ? 'Configurato' : 'Mancante'
    }
  });
});

// Gestione errori globale
app.use((err, req, res, next) => {
  console.error('💥 Errore globale del server:', err);
  res.status(500).json({ 
    success: false, 
    error: 'Errore interno del server',
    details: err.message 
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server in ascolto sulla porta ${PORT}`);
  console.log(`📧 Endpoint email: http://localhost:${PORT}/send`);
  console.log(`🧪 Test endpoint: http://localhost:${PORT}/test`);
  console.log(`🔑 Credenziali: ${process.env.GMAIL_USER ? '✅ Configurate' : '❌ Mancanti'}`);
});
