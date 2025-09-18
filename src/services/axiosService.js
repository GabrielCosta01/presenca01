import axios from 'axios';

// Serviço para requisições HTTP usando Axios
class AxiosService {
  constructor() {
    this.api = axios.create({
      baseURL: 'https://presenca.free.beeceptor.com', // URL do Beeceptor
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Interceptor de requisição
    this.api.interceptors.request.use(
      (config) => {
        console.log('Enviando requisição:', config.method.toUpperCase(), config.url);
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Interceptor de resposta
    this.api.interceptors.response.use(
      (response) => {
        console.log('Resposta recebida:', response.status, response.data);
        
        // Verificar se a resposta é JSON válido
        if (typeof response.data === 'string' && response.data.startsWith('Hey')) {
          // Se for uma mensagem de texto do Beeceptor, retornar como objeto
          return { message: response.data, success: true };
        }
        
        return response.data;
      },
      (error) => {
        console.error('Erro na resposta:', error.response?.data || error.message);
        throw new Error(`Falha na requisição: ${error.response?.data?.message || error.message}`);
      }
    );
  }

  // GET - Buscar usuários
  async get(endpoint) {
    return this.api.get(endpoint);
  }

  // POST - Criar usuário
  async post(endpoint, data) {
    return this.api.post(endpoint, data);
  }

  // PUT - Atualizar usuário
  async put(endpoint, data) {
    return this.api.put(endpoint, data);
  }

  // PATCH - Atualizar parcialmente
  async patch(endpoint, data) {
    return this.api.patch(endpoint, data);
  }

  // DELETE - Deletar usuário
  async delete(endpoint) {
    return this.api.delete(endpoint);
  }
}

export default new AxiosService();