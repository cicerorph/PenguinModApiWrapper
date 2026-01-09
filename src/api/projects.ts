import type { ApiClient } from './client';
import type {
  Project,
  ProjectMetadata,
  ProjectSearchParams,
  ProjectWrapper,
  FrontPageResponse,
  RemixesParams,
  CanViewProjectsResponse,
} from '../types/project';

export class ProjectsApi {
  constructor(private client: ApiClient) {}

  /**
   * Search for projects
   */
  async searchProjects(params: ProjectSearchParams): Promise<Project[]> {
    return this.client.get<Project[]>('/api/v1/projects/searchprojects', { params });
  }

  /**
   * Get all projects with pagination
   */
  async getProjects(page: number = 0, reverse: boolean = false): Promise<Project[]> {
    return this.client.get<Project[]>('/api/v1/projects/getprojects', {
      params: { page, reverse },
    });
  }

  /**
   * Get a specific project
   */
  async getProject(projectID: string, requestType: 'metadata'): Promise<ProjectMetadata>;
  async getProject(projectID: string, requestType: 'protobuf'): Promise<Uint8Array>;
  async getProject(projectID: string, requestType: 'thumbnail'): Promise<Uint8Array>;
  async getProject(projectID: string, requestType: 'assets'): Promise<Array<{ id: string; buffer: Uint8Array }>>;
  async getProject(
    projectID: string,
    requestType: 'metadata' | 'protobuf' | 'thumbnail' | 'assets' = 'metadata'
  ): Promise<unknown> {
    return this.client.get('/api/v1/projects/getproject', {
      params: { projectID, requestType },
    });
  }

  /**
   * Get project wrapper (project + assets)
   */
  async getProjectWrapper(projectId: string, safe: boolean = false): Promise<ProjectWrapper> {
    return this.client.get<ProjectWrapper>('/api/v1/projects/getprojectwrapper', {
      params: { projectId, safe },
    });
  }

  /**
   * Get featured projects
   */
  async getFeaturedProjects(page: number = 0): Promise<Project[]> {
    return this.client.get<Project[]>('/api/v1/projects/getfeaturedprojects', {
      params: { page },
    });
  }

  /**
   * Get front page projects
   */
  async getFrontPage(): Promise<FrontPageResponse> {
    return this.client.get<FrontPageResponse>('/api/v1/projects/frontpage');
  }

  /**
   * Get project remixes
   */
  async getRemixes(params: RemixesParams): Promise<Project[]> {
    return this.client.get<Project[]>('/api/v1/projects/getremixes', { params });
  }

  /**
   * Get a random project
   */
  async getRandomProject(): Promise<Project> {
    return this.client.get<Project>('/api/v1/projects/getrandomproject');
  }

  /**
   * Check if project viewing is enabled
   */
  async canViewProjects(): Promise<boolean> {
    const response = await this.client.get<CanViewProjectsResponse>('/api/v1/projects/canviewprojects');
    return response.viewing;
  }
}