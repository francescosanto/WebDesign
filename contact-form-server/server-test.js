const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post('/send', async (req, res) => {
  const { name, email, subject, message } = req.body;

  console.log('📧 Nuovo messaggio ricevuto:');
  console.log(`Nome: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Oggetto: ${subject}`);
  console.log(`Messaggio: ${message}`);
  console.log('---');

  // Simula l'invio (senza credenziali email)
  try {
    // Simula un delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    res.json({ 
      success: true, 
      message: 'Messaggio ricevuto! (Modalità test - email non inviata)',
      debug: 'Server funzionante, ma mancano le credenziali email per l\'invio reale'
    });
  } catch (err) {
    console.error('Errore:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Errore nel server',
      details: err.message 
    });
  }
});

// Endpoint di test per verificare che il server funzioni
app.get('/test', (req, res) => {
  res.json({ 
    message: 'Server funzionante! (Modalità test)', 
    timestamp: new Date().toISOString(),
    note: 'Questo è un test - le email non vengono inviate senza credenziali'
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server TEST in ascolto sulla porta ${PORT}`);
  console.log(`📧 Endpoint email: http://localhost:${PORT}/send`);
  console.log(`🧪 Test endpoint: http://localhost:${PORT}/test`);
  console.log(`⚠️  MODALITÀ TEST: Le email non vengono inviate`);
  console.log(`📝 Crea il file .env con le credenziali per l'invio reale`);
});
