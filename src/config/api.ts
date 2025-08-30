// Configurazione API
export const API_CONFIG = {
  // URL del server per lo sviluppo locale
  BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'https://tuo-dominio.com/api'  // Cambia con il tuo dominio in produzione
    : 'http://localhost:3001',
  
  // Endpoint per l'invio delle email
  SEND_EMAIL: '/send',
  
  // Timeout per le richieste (in millisecondi)
  TIMEOUT: 10000,
};

// Funzione helper per costruire gli URL completi
export const buildApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};
