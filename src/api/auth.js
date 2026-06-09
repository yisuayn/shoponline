const BASE_URL = 'http://localhost:3000/api';

// 通用请求方法
async function request(url, options = {}) {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${BASE_URL}${url}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
            ...options.headers
        }
    });
    
    const data = await response.json();
    
    if (!response.ok) {
        if (response.status === 401 && data.message?.includes('过期')) {
            localStorage.removeItem('token');
            localStorage.removeItem('userInfo');
            window.location.href = '/login';
        }
        throw new Error(data.message || '请求失败');
    }
    
    return data;
}

export const authAPI = {
    login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    logout: () => request('/auth/logout', { method: 'POST' }),
    getCurrentUser: () => request('/auth/me')
};

export default request;