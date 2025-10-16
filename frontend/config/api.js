// Configuração da API para conectar com o backend Rails
const API_BASE_URL = 'http://localhost:3000/api/v1';

// Configuração para diferentes ambientes
const getApiUrl = () => {
  // Para web (Expo Web)
  if (typeof window !== 'undefined' && window.location) {
    return 'http://localhost:3000/api/v1';
  }
  // Para desenvolvimento local
  return 'http://localhost:3000/api/v1';
};

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = null;
  }

  // Método para fazer requisições HTTP
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      mode: 'cors',
      credentials: 'omit',
      ...options,
    };

    console.log('Making request to:', url);
    console.log('Request config:', config);

    try {
      const response = await fetch(url, config);
      console.log('Response status:', response.status);
      console.log('Response headers:', [...response.headers.entries()]);
      
      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
        } catch (e) {
          errorData = { message: `HTTP error! status: ${response.status}` };
        }
        console.error('API error response:', errorData);
        throw new Error(errorData.message || errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('API success response:', data);
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Métodos de autenticação
  async login(email, password) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        auth: { email, password }
      }),
    });

    if (response.data?.token) {
      this.token = response.data.token;
      // Salvar token no AsyncStorage para persistência
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('auth_token', this.token);
      }
    }

    return response;
  }

  async register(userData) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        auth: userData
      }),
    });

    if (response.data?.token) {
      this.token = response.data.token;
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('auth_token', this.token);
      }
    }

    return response;
  }

  async logout() {
    await this.request('/auth/logout', { method: 'POST' });
    this.token = null;
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  }

  async getCurrentUser() {
    return await this.request('/auth/me');
  }

  // Métodos de usuários
  async getUsers(page = 1, perPage = 20) {
    return await this.request(`/users?page=${page}&per_page=${perPage}`);
  }

  async getUser(id) {
    return await this.request(`/users/${id}`);
  }

  // Health check
  async healthCheck() {
    return await this.request('/health');
  }

  // Inicializar token se existir
  initializeToken() {
    if (typeof localStorage !== 'undefined') {
      this.token = localStorage.getItem('auth_token');
    }
  }
}

// Instância global do cliente API
const apiClient = new ApiClient();

export default apiClient;
export { API_BASE_URL };
