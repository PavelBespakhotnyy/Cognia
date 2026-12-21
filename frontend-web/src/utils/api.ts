const BASE_URL = 'http://localhost:8080';

interface RequestOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: string;
}

async function checkResponse<T>(res: Response): Promise<T> {
  if (res.ok) {
    return res.json();
  }
  const errorData = await res.json().catch(() => ({ message: 'Request failed' }));
  return Promise.reject(errorData);
}

export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const res = await fetch(`${BASE_URL}${url}`, { ...options, headers });
  return checkResponse<T>(res);
}

// Эндпоинты для авторизации (по api-contract-preview.json)
export const loginUserApi = (formData: { email: string; password: string }) =>
  request<{ success: boolean; accessToken: string; refreshToken: string; user: any }>(
    '/api/auth/login',
    {
      method: 'POST',
      body: JSON.stringify(formData),
    }
  );