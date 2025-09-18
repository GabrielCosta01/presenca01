import React, { useState } from 'react';
import fetchService from '../services/fetchService';
import axiosService from '../services/axiosService';
import './ApiTester.css';

const ApiTester = () => {
  const [service, setService] = useState('fetch');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  });

  const currentService = service === 'fetch' ? fetchService : axiosService;

  const showMessage = (msg, type = 'info') => {
    setMessage({ text: msg, type });
    setTimeout(() => setMessage(''), 3000);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const clearForm = () => {
    setFormData({ name: '', email: '', age: '' });
    setEditingUser(null);
  };

  // CREATE - Criar usuário
  const createUser = async () => {
    if (!formData.name || !formData.email) {
      showMessage('Nome e email são obrigatórios', 'error');
      return;
    }

    setLoading(true);
    try {
      const newUser = {
        name: formData.name,
        email: formData.email,
        age: parseInt(formData.age) || 0
      };
      
      const result = await currentService.post('/users', newUser);
      showMessage('Usuário criado com sucesso!', 'success');
      clearForm();
      getUsers(); // Atualiza a lista
    } catch (error) {
      showMessage(`Erro ao criar usuário: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  // READ - Buscar usuários
  const getUsers = async () => {
    setLoading(true);
    try {
      const result = await currentService.get('/users');
      console.log('Resultado da API:', result);
      
      // Verificar se o resultado tem uma propriedade 'message' (resposta do Beeceptor)
      if (result && result.message && typeof result.message === 'string') {
        // Se for uma mensagem de texto, criar usuários de exemplo
        const exampleUsers = [
          { id: 1, name: 'João Silva', email: 'joao@email.com', age: 25 },
          { id: 2, name: 'Maria Santos', email: 'maria@email.com', age: 30 },
          { id: 3, name: 'Pedro Costa', email: 'pedro@email.com', age: 28 }
        ];
        setUsers(exampleUsers);
        showMessage('Usuários de exemplo carregados (Beeceptor ativo)', 'success');
      } else if (Array.isArray(result)) {
        setUsers(result);
        showMessage('Usuários carregados com sucesso!', 'success');
      } else if (result && typeof result === 'object') {
        // Se for um objeto único, colocar em array
        setUsers([result]);
        showMessage('Usuário carregado com sucesso!', 'success');
      } else {
        // Fallback para usuários de exemplo
        const exampleUsers = [
          { id: 1, name: 'Usuário Exemplo', email: 'exemplo@email.com', age: 25 }
        ];
        setUsers(exampleUsers);
        showMessage('Usuários de exemplo carregados', 'success');
      }
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
      showMessage(`Erro ao buscar usuários: ${error.message}`, 'error');
      // Em caso de erro, mostrar usuários de exemplo
      const exampleUsers = [
        { id: 1, name: 'Usuário Teste', email: 'teste@email.com', age: 20 }
      ];
      setUsers(exampleUsers);
    } finally {
      setLoading(false);
    }
  };

  // UPDATE - Atualizar usuário
  const updateUser = async () => {
    if (!editingUser || !formData.name || !formData.email) {
      showMessage('Selecione um usuário e preencha os campos obrigatórios', 'error');
      return;
    }

    setLoading(true);
    try {
      const updatedUser = {
        id: editingUser.id,
        name: formData.name,
        email: formData.email,
        age: parseInt(formData.age) || 0
      };
      
      await currentService.put(`/users/${editingUser.id}`, updatedUser);
      showMessage('Usuário atualizado com sucesso!', 'success');
      clearForm();
      getUsers(); // Atualiza a lista
    } catch (error) {
      showMessage(`Erro ao atualizar usuário: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  // DELETE - Deletar usuário
  const deleteUser = async (userId) => {
    if (!window.confirm('Tem certeza que deseja deletar este usuário?')) {
      return;
    }

    setLoading(true);
    try {
      await currentService.delete(`/users/${userId}`);
      showMessage('Usuário deletado com sucesso!', 'success');
      getUsers(); // Atualiza a lista
    } catch (error) {
      showMessage(`Erro ao deletar usuário: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const editUser = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name || '',
      email: user.email || '',
      age: user.age || ''
    });
  };

  return (
    <div className="crud-container">
      <header className="header">
        <h1>CRUD de Usuários</h1>
        <p>Gerenciamento básico com {service === 'fetch' ? 'Fetch API' : 'Axios'}</p>
      </header>

      {/* Seletor de Serviço */}
      <div className="service-selector">
        <label>
          <input
            type="radio"
            value="fetch"
            checked={service === 'fetch'}
            onChange={(e) => setService(e.target.value)}
          />
          Fetch API
        </label>
        <label>
          <input
            type="radio"
            value="axios"
            checked={service === 'axios'}
            onChange={(e) => setService(e.target.value)}
          />
          Axios
        </label>
      </div>

      {/* Mensagem */}
      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Formulário */}
      <div className="form-section">
        <h3>{editingUser ? 'Editar Usuário' : 'Novo Usuário'}</h3>
        <div className="form-grid">
          <input
            type="text"
            name="name"
            placeholder="Nome"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
          <input
            type="number"
            name="age"
            placeholder="Idade"
            value={formData.age}
            onChange={handleInputChange}
          />
        </div>
        
        <div className="form-actions">
          {editingUser ? (
            <>
              <button onClick={updateUser} disabled={loading} className="btn-update">
                {loading ? 'Atualizando...' : 'Atualizar'}
              </button>
              <button onClick={clearForm} className="btn-cancel">
                Cancelar
              </button>
            </>
          ) : (
            <button onClick={createUser} disabled={loading} className="btn-create">
              {loading ? 'Criando...' : 'Criar Usuário'}
            </button>
          )}
        </div>
      </div>

      {/* Ações CRUD */}
      <div className="crud-actions">
        <button onClick={getUsers} disabled={loading} className="btn-read">
          {loading ? 'Carregando...' : 'Listar Usuários'}
        </button>
      </div>

      {/* Lista de Usuários */}
      <div className="users-section">
        <h3>Usuários ({users.length})</h3>
        {users.length === 0 ? (
          <p className="no-users">Nenhum usuário encontrado. Clique em "Listar Usuários" para carregar.</p>
        ) : (
          <div className="users-list">
            {users.map((user, index) => (
              <div key={user.id || index} className="user-card">
                <div className="user-info">
                  <h4>{user.name}</h4>
                  <p>{user.email}</p>
                  {user.age && <span>Idade: {user.age}</span>}
                </div>
                <div className="user-actions">
                  <button onClick={() => editUser(user)} className="btn-edit">
                    Editar
                  </button>
                  <button onClick={() => deleteUser(user.id)} className="btn-delete">
                    Deletar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApiTester;