import { getCookie } from './cookies';

const BASE_URL = 'http://localhost:8080';

interface RequestOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: BodyInit | null;
}

async function checkResponse<T>(res: Response): Promise<T> {
  if (res.ok) {
    // 204 No Content (e.g., DELETE) — no body
    if (res.status === 204) {
      return undefined as unknown as T;
    }
    return res.json();
  }

  const errorData = await res.json().catch(() => ({ message: 'Request failed' }));
  return Promise.reject(errorData);
}

export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    ...(options.headers ?? {}),
  };

  // Automatically add JWT from cookie
  const token = getCookie('accessToken');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // We set the Content-Type only if it’s not FormData.
  const isFormData = options.body instanceof FormData;
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers,
  });

  return checkResponse<T>(res);
}

// --- Auth (can be left here for backward compatibility) ---
export const loginUserApi = (formData: { email: string; password: string }) =>
  request<{
    accessToken: string;
    refreshToken: string;
    user: {
      id: string;
      email: string;
      role: 'TUTOR' | 'STUDENT' | 'PARENT';
      firstName: string;
      lastName: string;
    };
  }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(formData),
  });