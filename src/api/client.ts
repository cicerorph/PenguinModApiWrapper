import type { RequestConfig, ErrorResponse } from '../types/common';

export class ApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;

  constructor(baseUrl: string = 'https://projects.penguinmod.com') {
    this.baseUrl = baseUrl;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  /**
   * Make a GET request
   */
  async get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    const url = this.buildUrl(endpoint, config?.params);
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        ...this.defaultHeaders,
        ...config?.headers,
      },
    });

    if (!response || !response.headers) {
      throw new Error('Invalid response received from fetch');
    }

    return this.handleResponse<T>(response);
  }

  /**
   * Make a POST request
   */
  async post<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    const url = this.buildUrl(endpoint);
    const isFormData = config?.body instanceof FormData;

    const headers = { ...this.defaultHeaders, ...config?.headers };
    if (isFormData) {
      delete headers['Content-Type'];
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: isFormData ? (config.body as FormData) : JSON.stringify(config?.body || {}),
    });

    if (!response || !response.headers) {
      throw new Error('Invalid response received from fetch');
    }

    return this.handleResponse<T>(response);
  }

  /**
   * Build full URL with query parameters
   */
  private buildUrl(endpoint: string, params?: Record<string, string | number | boolean | undefined>): string {
    const url = new URL(endpoint, this.baseUrl);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    return url.toString();
  }

  /**
   * Handle API response
   */
  private async handleResponse<T>(response: Response): Promise<T> {
    const contentType = response.headers.get('content-type');

    if (contentType?.includes('image/') || contentType?.includes('application/octet-stream')) {
      const buffer = await response.arrayBuffer();
      return new Uint8Array(buffer) as unknown as T;
    }

    if (contentType?.includes('text/plain') || contentType?.includes('text/html')) {
      const text = await response.text();
      return text as unknown as T;
    }

    let data: unknown;
    try {
      data = await response.json();
    } catch (error) {
      throw new Error(`Failed to parse response as JSON: ${error}`);
    }

    if (!response.ok) {
      const errorData = data as ErrorResponse;
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    return data as T;
  }

  /**
   * Set base URL
   */
  setBaseUrl(url: string): void {
    this.baseUrl = url;
  }

  /**
   * Set default headers
   */
  setHeaders(headers: Record<string, string>): void {
    this.defaultHeaders = { ...this.defaultHeaders, ...headers };
  }
}