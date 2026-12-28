import axios, { type AxiosInstance } from 'axios';

let baseURL = '/api';
let client: AxiosInstance | null = null;

export interface ApiClientOptions {
  baseURL?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  statusCode: number;
  data: T;
}

function isApiResponse(value: unknown): value is ApiResponse<unknown> {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Partial<ApiResponse<unknown>>;

  return (
    typeof candidate.success === 'boolean' &&
    typeof candidate.message === 'string' &&
    typeof candidate.statusCode === 'number' &&
    'data' in candidate
  );
}

/**
 * Configures the shared Axios client. Call this once in each app entrypoint
 * with the platform-specific API URL (VITE_API_URL / EXPO_PUBLIC_API_URL).
 */
export function configureApiClient(options: ApiClientOptions = {}): void {
  if (options.baseURL) {
    baseURL = options.baseURL;
  }
  client = null;
}

export function getApiClient(): AxiosInstance {
  if (!client) {
    client = axios.create({
      baseURL,
      headers: { 'Content-Type': 'application/json' },
    });

    // The API always responds with { success, message, statusCode, data }.
    // Unwrap `data` here so existing services keep returning their domain types.
    client.interceptors.response.use((response) => {
      if (isApiResponse(response.data)) {
        response.data = response.data.data;
      }
      return response;
    });
  }
  return client;
}
