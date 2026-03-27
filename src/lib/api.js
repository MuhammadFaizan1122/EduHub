const BASE_URL = 'http://localhost:3000/api/v1';

const getHeaders = (token = null) => {
    const headers = {
        'Content-Type': 'application/json',
    };
    
    // Use provided token or pull from localStorage automatically
    const authToken = token || (typeof window !== 'undefined' ? localStorage.getItem('token') : null);
    
    if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }
    return headers;
};

const handleResponse = async (response, endpoint) => {
    let data;
    try {
        data = await response.json();
    } catch (err) {
        // Fallback for non-JSON or empty responses
        data = { message: 'Unexpected response' };
    }
    
    // If unauthorized and not a login attempt, logout and redirect
    if (response.status === 401 && !endpoint.includes('/auth/login')) {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return;
    }

    if (!response.ok) throw new Error(data.message || 'Something went wrong');
    return data;
};

const request = async (endpoint, options = {}, token = null, isFormData = false) => {
    const headers = isFormData ? {} : getHeaders(token);
    
    // Handle Authorization for FormData
    if (isFormData) {
        const authToken = token || (typeof window !== 'undefined' ? localStorage.getItem('token') : null);
        if (authToken) {
            headers['Authorization'] = `Bearer ${authToken}`;
        }
    }

    const fetchOptions = {
        ...options,
        headers: {
            ...headers,
            ...options.headers
        }
    };

    if (options.body) {
        fetchOptions.body = isFormData ? options.body : JSON.stringify(options.body);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, fetchOptions);
    return handleResponse(response, endpoint);
};

export const api = {
    async get(endpoint, token = null) {
        return request(endpoint, { method: 'GET' }, token);
    },

    async post(endpoint, body, token = null, isFormData = false) {
        return request(endpoint, { method: 'POST', body }, token, isFormData);
    },

    async patch(endpoint, body, token = null, isFormData = false) {
        return request(endpoint, { method: 'PATCH', body }, token, isFormData);
    },

    async delete(endpoint, token = null) {
        return request(endpoint, { method: 'DELETE' }, token);
    }
};
