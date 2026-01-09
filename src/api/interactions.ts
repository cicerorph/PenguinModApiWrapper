import type { ApiClient } from './client';
import type {
  VoteResponse,
  LoveResponse,
} from '../types/interaction';

export class InteractionsApi {
  constructor(private client: ApiClient) {}

  /**
   * Get number of votes for a project
   */
  async getVotes(projectID: string): Promise<number> {
    const response = await this.client.get<VoteResponse>('/api/v1/projects/getVotes', {
      params: { projectID },
    });
    return response.votes;
  }

  /**
   * Get number of loves for a project
   */
  async getLoves(projectID: string): Promise<number> {
    const response = await this.client.get<LoveResponse>('/api/v1/projects/getLoves', {
      params: { projectID },
    });
    return response.loves;
  }
}