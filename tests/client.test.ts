import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ApiClient } from '../src/api/client';

describe('ApiClient', () => {
  let client: ApiClient;
  let fetchMock: any;
  let originalFetch: typeof fetch;

  beforeEach(() => {
    client = new ApiClient();
    originalFetch = global.fetch;
    fetchMock = vi.fn();
    global.fetch = fetchMock;
  });

  afterEach(() => {
    global.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  describe('constructor', () => {
    it('should initialize with default base URL', () => {
      const client = new ApiClient();
      expect(client).toBeDefined();
    });

    it('should initialize with custom base URL', () => {
      const customUrl = 'https://custom.api.com';
      const client = new ApiClient(customUrl);
      expect(client).toBeDefined();
    });
  });

  describe('get', () => {
    it('should make a GET request and return JSON data', async () => {
      const mockData = { id: 1, name: 'Test' };
      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => mockData,
      });

      const result = await client.get('/test');

      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining('/test'),
        expect.objectContaining({
          method: 'GET',
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
          }),
        })
      );
      expect(result).toEqual(mockData);
    });

    it('should handle query parameters', async () => {
      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({}),
      });

      await client.get('/test', {
        params: { foo: 'bar', page: 1, active: true },
      });

      const callUrl = fetchMock.mock.calls[0][0];
      expect(callUrl).toContain('foo=bar');
      expect(callUrl).toContain('page=1');
      expect(callUrl).toContain('active=true');
    });

    it('should ignore undefined and null parameters', async () => {
      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({}),
      });

      await client.get('/test', {
        params: { foo: 'bar', nullParam: null, undefinedParam: undefined } as any,
      });

      const callUrl = fetchMock.mock.calls[0][0];
      expect(callUrl).toContain('foo=bar');
      expect(callUrl).not.toContain('nullParam');
      expect(callUrl).not.toContain('undefinedParam');
    });

    it('should merge custom headers', async () => {
      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({}),
      });

      await client.get('/test', {
        headers: { 'X-Custom-Header': 'value' },
      });

      expect(fetchMock).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
            'X-Custom-Header': 'value',
          }),
        })
      );
    });

    it('should handle binary (image) responses', async () => {
      const mockBuffer = new Uint8Array([1, 2, 3, 4]);
      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'image/png' }),
        arrayBuffer: async () => mockBuffer.buffer,
      });

      const result = await client.get<Uint8Array>('/test');

      expect(result).toBeInstanceOf(Uint8Array);
      expect(result).toEqual(mockBuffer);
    });

    it('should handle text responses', async () => {
      const mockText = 'Plain text response';
      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'text/plain' }),
        text: async () => mockText,
      });

      const result = await client.get<string>('/test');

      expect(result).toBe(mockText);
    });

    it('should throw error on failed JSON parsing', async () => {
      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => {
          throw new Error('Invalid JSON');
        },
      });

      await expect(client.get('/test')).rejects.toThrow('Failed to parse response');
    });

    it('should throw error with error message from API', async () => {
      const errorMessage = 'Something went wrong';
      fetchMock.mockResolvedValueOnce({
        ok: false,
        status: 400,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({ error: errorMessage }),
      });

      await expect(client.get('/test')).rejects.toThrow(errorMessage);
    });

    it('should throw generic error when no error message provided', async () => {
      fetchMock.mockResolvedValueOnce({
        ok: false,
        status: 500,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({}),
      });

      await expect(client.get('/test')).rejects.toThrow('HTTP error! status: 500');
    });
  });

  describe('post', () => {
    it('should make a POST request with JSON body', async () => {
      const mockData = { success: true };
      const requestBody = { name: 'Test' };

      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => mockData,
      });

      const result = await client.post('/test', { body: requestBody });

      expect(fetchMock).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          method: 'POST',
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
          }),
          body: JSON.stringify(requestBody),
        })
      );
      expect(result).toEqual(mockData);
    });

    it('should handle FormData body', async () => {
      const mockData = { success: true };
      const formData = new FormData();
      formData.append('file', 'test');

      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => mockData,
      });

      await client.post('/test', { body: formData });

      const callArgs = fetchMock.mock.calls[0][1];
      expect(callArgs.method).toBe('POST');
      expect(callArgs.body).toBeInstanceOf(FormData);
      // Content-Type should not be set for FormData (browser sets it with boundary)
      expect(callArgs.headers['Content-Type']).toBeUndefined();
    });

    it('should handle empty body', async () => {
      const mockData = { success: true };

      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => mockData,
      });

      await client.post('/test');

      expect(fetchMock).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({}),
        })
      );
    });

    it('should merge custom headers', async () => {
      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({}),
      });

      await client.post('/test', {
        headers: { 'Authorization': 'Bearer token' },
      });

      expect(fetchMock).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
            'Authorization': 'Bearer token',
          }),
        })
      );
    });
  });

  describe('setBaseUrl', () => {
    it('should update base URL', async () => {
      const newBaseUrl = 'https://new.api.com';
      client.setBaseUrl(newBaseUrl);

      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({}),
      });

      await client.get('/test');

      const callUrl = fetchMock.mock.calls[0][0];
      expect(callUrl).toContain(newBaseUrl);
    });
  });

  describe('setHeaders', () => {
    it('should update default headers', async () => {
      client.setHeaders({ 'X-API-Key': 'secret' });

      fetchMock.mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({}),
      });

      await client.get('/test');

      expect(fetchMock).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: expect.objectContaining({
            'X-API-Key': 'secret',
          }),
        })
      );
    });
  });
});
