# Server Form di Contatto

Questo server gestisce l'invio delle email dal form di contatto del tuo sito web.

## 🚀 Installazione

1. **Installa le dipendenze:**
   ```bash
   npm install
   ```

2. **Configura le credenziali email:**
   - Copia il file `env.example` in `.env`
   - Sostituisci `LA_TUA_APP_PASSWORD_QUI` con la tua app password di Gmail
   - Oppure modifica direttamente `server.js` con le tue credenziali

3. **Avvia il server:**
   ```bash
   node server.js
   ```

## 📧 Configurazione Gmail

Per usare Gmail con Nodemailer, devi:

1. Attivare l'autenticazione a 2 fattori sul tuo account Google
2. Generare una "App Password" specifica per Nodemailer
3. Usare quella password invece della password normale

## 🔧 Endpoint

- `POST /send` - Invia email dal form di contatto
- `GET /test` - Test per verificare che il server funzioni

## 📝 Formato Richiesta

```json
{
  "name": "Nome Utente",
  "email": "utente@email.com",
  "subject": "Oggetto del messaggio",
  "message": "Contenuto del messaggio"
}
```

## 🌐 CORS

Il server è configurato per accettare richieste dal tuo sito web. Se hai problemi, verifica che l'URL del tuo sito sia incluso nelle impostazioni CORS.

## 🚨 Sicurezza

- Non committare mai le tue credenziali email nel codice
- Usa sempre variabili d'ambiente per le informazioni sensibili
- Considera l'uso di servizi email professionali per progetti in produzione
