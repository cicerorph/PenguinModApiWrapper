import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MiscApi } from '../src/api/misc';
import { ApiClient } from '../src/api/client';

describe('MiscApi', () => {
  let miscApi: MiscApi;
  let mockClient: ApiClient;

  beforeEach(() => {
    mockClient = {
      get: vi.fn(),
    } as any;
    miscApi = new MiscApi(mockClient);
  });

  describe('getStats', () => {
    it('should get platform statistics', async () => {
      const mockStats = {
        userCount: 43275,
        bannedCount: 349,
        projectCount: 53036,
        remixCount: 3992,
        featuredCount: 156,
        totalViews: 1303137,
        current_mem_usage: {
          rss: 417136640,
          heapTotal: 76693504,
          heapUsed: 41338952,
        },
      };
      (mockClient.get as any).mockResolvedValueOnce(mockStats);

      const result = await miscApi.getStats();

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/misc/getStats');
      expect(result).toEqual(mockStats);
    });
  });

  describe('ping', () => {
    it('should ping the API', async () => {
      const mockResponse = 'Pong!';
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await miscApi.ping();

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/ping');
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getApiMetadata', () => {
    it('should get API metadata', async () => {
      const mockMetadata = {
        unavailable: { main: false },
        testing: { main: false },
        documentation: { available: false, url: '' },
        version: {
          host: 'server',
          string: 'v1.0.0-stable',
          number: 1,
          start: 'v1.0.0',
          agent: { name: 'Server-1' },
        },
        detail: {},
      };
      (mockClient.get as any).mockResolvedValueOnce(mockMetadata);

      const result = await miscApi.getApiMetadata();

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/');
      expect(result).toEqual(mockMetadata);
    });
  });
});
