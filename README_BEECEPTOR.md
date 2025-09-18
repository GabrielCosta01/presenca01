# 🚀 Configuração do Beeceptor para Testes de API

## O que é o Beeceptor?

O Beeceptor é uma ferramenta online gratuita que permite criar APIs mock (simuladas) rapidamente, sem necessidade de configuração de servidor. É perfeito para desenvolvimento e testes.

## Como Configurar:

### 1. Acesse o Beeceptor
- Vá para: https://beeceptor.com/
- Clique em "Create a mock server"

### 2. Crie seu Endpoint
- Escolha um nome único para seu endpoint (ex: `meu-projeto-api`)
- Sua URL será: `https://meu-projeto-api.free.beeceptor.com`

### 3. Configure as Rotas (Opcional)
O Beeceptor responde automaticamente a qualquer rota, mas você pode configurar respostas específicas:

#### Exemplo de Configuração para `/users`:
```json
{
  "users": [
    {
      "id": 1,
      "name": "João Silva",
      "email": "joao@email.com",
      "age": 25
    },
    {
      "id": 2,
      "name": "Maria Santos",
      "email": "maria@email.com",
      "age": 30
    }
  ]
}
```

### 4. Atualize os Arquivos de Serviço

#### No arquivo `src/services/fetchService.js`:
```javascript
// Substitua esta linha:
const BASE_URL = 'https://your-endpoint.free.beeceptor.com';

// Por sua URL do Beeceptor:
const BASE_URL = 'https://meu-projeto-api.free.beeceptor.com';
```

#### No arquivo `src/services/axiosService.js`:
```javascript
// Substitua esta linha:
const BASE_URL = 'https://your-endpoint.free.beeceptor.com';

// Por sua URL do Beeceptor:
const BASE_URL = 'https://meu-projeto-api.free.beeceptor.com';
```

## Métodos HTTP Suportados:

### GET `/users`
- Retorna lista de usuários
- Resposta automática ou configurada

### POST `/users`
- Cria novo usuário
- Envia dados no body da requisição

### PUT `/users/1`
- Atualiza usuário completo
- Substitui todos os dados do usuário

### PATCH `/users/1`
- Atualização parcial
- Modifica apenas campos específicos

### DELETE `/users/1`
- Remove usuário
- Retorna confirmação de exclusão

## Monitoramento:

O Beeceptor oferece um painel onde você pode:
- Ver todas as requisições em tempo real
- Verificar headers, body e parâmetros
- Analisar o histórico de chamadas
- Configurar respostas personalizadas

## Dicas:

1. **URLs Dinâmicas**: O Beeceptor aceita qualquer rota, então `/users/123` funcionará automaticamente
2. **CORS**: Já configurado para aceitar requisições de qualquer origem
3. **Persistência**: Os dados não são persistidos entre sessões (é um mock)
4. **Rate Limit**: Versão gratuita tem limite de requisições por minuto

## Exemplo de Uso:

Após configurar sua URL, teste no navegador:
- `https://seu-endpoint.free.beeceptor.com/users` - deve retornar uma resposta JSON

Agora sua aplicação React está pronta para fazer requisições para a API mock!