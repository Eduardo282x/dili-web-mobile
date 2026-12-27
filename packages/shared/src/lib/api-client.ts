import axios, { type AxiosInstance } from 'axios';

let baseURL = '/api';
let client: AxiosInstance | null = null;

export interface ApiClientOptions {
  baseURL?: string;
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
  }
  return client;
}
