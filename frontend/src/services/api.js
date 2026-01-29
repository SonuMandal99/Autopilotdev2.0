import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Create a separate axios instance for status checks (base URL without /api/v1)
const baseApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  timeout: 10000, // 10 seconds timeout for health checks
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Handle errors
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          console.error('Unauthorized - Redirecting to login');
          localStorage.removeItem('token');
          window.location.href = '/login';
          break;
        case 403:
          console.error('Forbidden - Insufficient permissions');
          break;
        case 404:
          console.error('Resource not found');
          break;
        case 429:
          console.error('Too many requests - Rate limited');
          break;
        case 500:
          console.error('Server error');
          break;
        default:
          console.error(`Error ${status}: ${data?.message || 'Unknown error'}`);
      }
    } else if (error.request) {
      // Request made but no response
      console.error('No response from server - Network error');
    } else {
      // Something else happened
      console.error('Request error:', error.message);
    }
    
    return Promise.reject(error.response?.data || { 
      message: error.message || 'Network error occurred' 
    });
  }
);

// API helper functions
export const apiHelper = {
  // Backend connection status check
  async checkBackendConnection() {
    try {
      const response = await baseApi.get('/status');
      return {
        connected: true,
        data: response.data,
        message: 'Backend is running and accessible'
      };
    } catch (error) {
      return {
        connected: false,
        error: error.message,
        message: `Cannot connect to backend at ${baseApi.defaults.baseURL}`
      };
    }
  },

  // Health check
  async healthCheck() {
    return api.get('/health');
  },

  // Generic GET request
  async get(endpoint, params = {}) {
    return api.get(endpoint, { params });
  },

  // Generic POST request
  async post(endpoint, data = {}) {
    return api.post(endpoint, data);
  },

  // Generic PUT request
  async put(endpoint, data = {}) {
    return api.put(endpoint, data);
  },

  // Generic PATCH request
  async patch(endpoint, data = {}) {
    return api.patch(endpoint, data);
  },

  // Generic DELETE request
  async delete(endpoint) {
    return api.delete(endpoint);
  },

  // File upload
  async uploadFile(endpoint, file, onUploadProgress = null) {
    const formData = new FormData();
    formData.append('file', file);
    
    return api.post(endpoint, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    });
  },

  // Download file
  async downloadFile(endpoint) {
    return api.get(endpoint, {
      responseType: 'blob',
    });
  },

  // Set auth token
  setAuthToken(token) {
    if (token) {
      localStorage.setItem('token', token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      localStorage.removeItem('token');
      delete api.defaults.headers.common['Authorization'];
    }
  },

  // Clear auth token
  clearAuthToken() {
    this.setAuthToken(null);
  },

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('token');
  },

  // Get current user info
  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Set current user info
  setCurrentUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
  },

  // Clear current user info
  clearCurrentUser() {
    localStorage.removeItem('user');
  },

  // Logout user
  logout() {
    this.clearAuthToken();
    this.clearCurrentUser();
    window.location.href = '/login';
  },

  // ===== ANALYZE API METHODS =====
  
  // Analyze repository
  async analyzeRepository(repoUrl, options = {}) {
    const { branch = 'main', depth = 3, includeDependencies = true } = options;
    return api.post('/analyze/repository', {
      url: repoUrl,
      branch,
      depth,
      includeDependencies
    });
  },

  // Get analysis by ID
  async getAnalysisById(analysisId, options = {}) {
    const { includeFiles = false, includeMetrics = false } = options;
    return api.get(`/analyze/${analysisId}`, {
      params: {
        includeFiles,
        includeMetrics
      }
    });
  },

  // Get all analyses
  async getAnalyses(pagination = {}) {
    const { page = 1, limit = 10, sortBy = 'createdAt', order = 'desc' } = pagination;
    return api.get('/analyze', {
      params: {
        page,
        limit,
        sortBy,
        order
      }
    });
  },

  // Validate repository URL
  async validateRepository(repoUrl) {
    return api.post('/analyze/validate', {
      url: repoUrl
    });
  },

  // Get AI suggestions for analysis
  async getSuggestions(analysisId, options = {}) {
    const { aspects = [], includeExamples = true } = options;
    return api.post(`/analyze/${analysisId}/suggest`, {
      aspects,
      includeExamples
    });
  },

  // ===== DEPLOY API METHODS =====

  // Deploy application
  async deployApp(deploymentData) {
    return api.post('/deploy', deploymentData);
  },

  // Get deployment status
  async getDeploymentStatus(deploymentId) {
    return api.get(`/deploy/${deploymentId}`);
  },

  // ===== DOCKER API METHODS =====

  // Build Docker image
  async buildDockerImage(buildData) {
    return api.post('/docker/build', buildData);
  },

  // ===== KUBERNETES API METHODS =====

  // Deploy to Kubernetes
  async deployToK8s(k8sData) {
    return api.post('/k8s/deploy', k8sData);
  },

  // ===== CI/CD API METHODS =====

  // Create CI/CD pipeline
  async createCicdPipeline(pipelineData) {
    return api.post('/cicd/create', pipelineData);
  },
};

// Export axios instance as default
export default api;