import { ApiClient } from './api/client';
import { ProjectsApi } from './api/projects';
import { UsersApi } from './api/users';
import { InteractionsApi } from './api/interactions';
import { MiscApi } from './api/misc';
import type { PenguinModApiConfig } from './types/common';

export class PenguinModApi {
  private client: ApiClient;
  public projects: ProjectsApi;
  public users: UsersApi;
  public interactions: InteractionsApi;
  public misc: MiscApi;

  /**
   * Create a new PenguinMod API client
   * 
   * @param config - Configuration options
   * @param config.baseUrl - Base URL for the API (default: https://projects.penguinmod.com)
   */
  constructor(config?: PenguinModApiConfig) {
    this.client = new ApiClient(config?.baseUrl);
    this.projects = new ProjectsApi(this.client);
    this.users = new UsersApi(this.client);
    this.interactions = new InteractionsApi(this.client);
    this.misc = new MiscApi(this.client);
  }

  /**
   * Set base URL
   * 
   * @param url - Base URL for the API
   */
  setBaseUrl(url: string): void {
    this.client.setBaseUrl(url);
  }
}

export * from './types';
export { ApiClient } from './api/client';
export { ProjectsApi } from './api/projects';
export { UsersApi } from './api/users';
export { InteractionsApi } from './api/interactions';
export { MiscApi } from './api/misc';

export default PenguinModApi;