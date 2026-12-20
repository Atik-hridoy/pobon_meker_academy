const base = import.meta.env.VITE_API_URL || 'http://localhost:8080';
export async function apiRequest(path, {token, ...options} = {}) {
 const response = await fetch(base + path, {...options, headers: {'Content-Type':'application/json', ...(token ? {Authorization:'Bearer '+token} : {}), ...options.headers}});
 if (!response.ok) throw new Error('Request failed: '+response.status);
 return response.json();
}
