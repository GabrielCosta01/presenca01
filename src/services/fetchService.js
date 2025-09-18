// Serviço para requisições HTTP usando Fetch API
class FetchService {
  constructor() {
    this.baseURL = 'https://presenca.free.beeceptor.com'; // Substitua pela sua URL do Beeceptor
  }

  // Método auxiliar para fazer requisições
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
      }
      
      // Verificar se a resposta tem conteúdo antes de tentar fazer parse JSON
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        return data;
      } else {
        // Se não for JSON, retornar o texto da resposta
        const text = await response.text();
        console.log('Resposta não-JSON recebida:', text);
        return { message: text, success: true };
      }
    } catch (error) {
      console.error('Erro na requisição:', error);
      throw new Error(`Falha na requisição: ${error.message}`);
    }
  }

  // GET - Buscar usuários
  async get(endpoint) {
    return this.request(endpoint, {
      method: 'GET'
    });
  }

  // POST - Criar usuário
  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // PUT - Atualizar usuário
  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  // PATCH - Atualizar parcialmente
  async patch(endpoint, data) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data)
    });
  }

  // DELETE - Deletar usuário
  async delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE'
    });
  }
}

export default new FetchService();