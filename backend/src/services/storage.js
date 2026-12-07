/**
 * Camada de armazenamento (ainda SEM banco de dados).
 *
 * Nada aqui grava dados de verdade, e as respostas da API dizem isso com clareza
 * (persisted: false). Para ativar a persistência, implemente os dois métodos
 * abaixo com o banco escolhido (PostgreSQL, MySQL, MongoDB, Supabase...) e
 * retorne { stored: true, id }.
 */
export const storage = {
  isConfigured: false,

  // eslint-disable-next-line no-unused-vars
  async saveBooking(booking) {
    return { stored: false };
  },

  // eslint-disable-next-line no-unused-vars
  async saveContact(contact) {
    return { stored: false };
  },
};
