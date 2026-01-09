import { describe, it, expect, vi, beforeEach } from 'vitest';
import { InteractionsApi } from '../src/api/interactions';
import { ApiClient } from '../src/api/client';

describe('InteractionsApi', () => {
  let interactionsApi: InteractionsApi;
  let mockClient: ApiClient;

  beforeEach(() => {
    mockClient = {
      get: vi.fn(),
    } as any;
    interactionsApi = new InteractionsApi(mockClient);
  });

  describe('getVotes', () => {
    it('should get number of votes for a project', async () => {
      const mockResponse = { votes: 42 };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await interactionsApi.getVotes('123');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getVotes', {
        params: { projectID: '123' },
      });
      expect(result).toBe(42);
    });
  });

  describe('getLoves', () => {
    it('should get number of loves for a project', async () => {
      const mockResponse = { loves: 15 };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await interactionsApi.getLoves('123');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getLoves', {
        params: { projectID: '123' },
      });
      expect(result).toBe(15);
    });
  });
});
