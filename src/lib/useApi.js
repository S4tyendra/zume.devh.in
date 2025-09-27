const API_BASE = 'http://localhost:8888/api/zume';


export function Token() {
    return localStorage.getItem('token');
}

export function setToken(token) {
    localStorage.setItem('token', token);
}


export async function getUser() {
    const token = Token();
    if (!token) return null;
    const url = `${API_BASE}/me`;
    
    const response  = await fetch(url, {
        headers: {
            'X-API-KEY': token,
        }
    });

    if (!response.ok) {
        return {
            success: false,
            response: await response?.json(),
            status: response.status,
            statusText: response.statusText,
        };
    }

    return {
        success: true,
        response: await response?.json(),
        status: response.status,
        statusText: response.statusText,
    }
}

export async function getMe() {
    const token = Token();
    if (!token) return { success: false, error: 'No token found' };
    
    const url = `${API_BASE}/me`;
    
    const response = await fetch(url, {
        headers: {
            'X-API-KEY': token,
        }
    });

    if (!response.ok) {
        return {
            success: false,
            response: await response?.json(),
            status: response.status,
            statusText: response.statusText,
        };
    }

    return {
        success: true,
        response: await response?.json(),
        status: response.status,
        statusText: response.statusText,
    }
}

export async function getDriveUrl() {
    const token = Token();
    if (!token) return { success: false, error: 'No token found' };
    
    const url = `${API_BASE}/google-drive`;
    
    const response = await fetch(url, {
        headers: {
            'X-API-KEY': token,
        }
    });

    if (!response.ok) {
        return {
            success: false,
            response: await response?.json(),
            status: response.status,
            statusText: response.statusText,
        };
    }

    return {
        success: true,
        response: await response?.json(),
        status: response.status,
        statusText: response.statusText,
    }
}

export async function handleGoogleCallback(code, state) {
    const url = `${API_BASE}/google-callback?code=${encodeURIComponent(code)}&state=${encodeURIComponent(state)}`;
    
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Accept': 'application/json, application/problem+json'
        }
    });

    const data = await response.json();

    if (!response.ok) {
        return {
            success: false,
            response: data,
            status: response.status,
            statusText: response.statusText,
        };
    }

    return {
        success: true,
        response: data,
        status: response.status,
        statusText: response.statusText,
    }
}

export async function handleDriveCallback(code, state) {
    const url = `${API_BASE}/drive-callback?code=${encodeURIComponent(code)}&state=${encodeURIComponent(state)}`;
    
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Accept': 'application/json, application/problem+json'
        }
    });

    const data = await response.json();

    if (!response.ok) {
        return {
            success: false,
            response: data,
            status: response.status,
            statusText: response.statusText,
        };
    }

    return {
        success: true,
        response: data,
        status: response.status,
        statusText: response.statusText,
    }
}

export async function getLoginUrl() {
    const url = `${API_BASE}/google`;
    const response  = await fetch(url);
    
    if (!response.ok) {
        return {
            success: false,
            response: await response?.json(),
            status: response.status,
            statusText: response.statusText,
        };
    }
    return {
        success: true,
        response: await response?.json(),
        status: response.status,
        statusText: response.statusText,
    }
}