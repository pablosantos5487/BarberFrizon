import { createApp } from './app.js';
import { env } from './config/env.js';
import { storage } from './services/storage.js';

const app = createApp();

app.listen(env.port, () => {
  console.log(`Frizon Barber API rodando em http://localhost:${env.port}/api`);
  if (!storage.isConfigured) {
    console.warn(
      'Aviso: nenhum banco de dados configurado. Agendamentos e contatos são validados, mas NÃO são gravados (veja src/services/storage.js).'
    );
  }
});
