import type { ApiClient } from './client';
import type { Stats } from '../types/misc';

export class MiscApi {
  constructor(private client: ApiClient) {}

  /**
   * Get platform statistics
   */
  async getStats(): Promise<Stats> {
    return this.client.get<Stats>('/api/v1/misc/getStats');
  }

  /**
   * Ping the API
   */
  async ping(): Promise<string> {
    return this.client.get<string>('/api/v1/ping');
  }

  /**
   * Get API metadata
   */
  async getApiMetadata(): Promise<Record<string, unknown>> {
    return this.client.get<Record<string, unknown>>('/api/v1/');
  }
}