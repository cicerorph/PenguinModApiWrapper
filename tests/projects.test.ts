import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ProjectsApi } from '../src/api/projects';
import { ApiClient } from '../src/api/client';

describe('ProjectsApi', () => {
  let projectsApi: ProjectsApi;
  let mockClient: ApiClient;

  beforeEach(() => {
    mockClient = {
      get: vi.fn(),
      post: vi.fn(),
    } as any;
    projectsApi = new ProjectsApi(mockClient);
  });

  describe('searchProjects', () => {
    it('should search for projects with given parameters', async () => {
      const mockProjects = [
        { id: '1', title: 'Project 1' },
        { id: '2', title: 'Project 2' },
      ];
      (mockClient.get as any).mockResolvedValueOnce(mockProjects);

      const params = { query: 'platformer', page: 0 };
      const result = await projectsApi.searchProjects(params);

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/searchprojects', {
        params,
      });
      expect(result).toEqual(mockProjects);
    });
  });

  describe('getProjects', () => {
    it('should get all projects with default parameters', async () => {
      const mockProjects = [{ id: '1', title: 'Project 1' }];
      (mockClient.get as any).mockResolvedValueOnce(mockProjects);

      const result = await projectsApi.getProjects();

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getprojects', {
        params: { page: 0, reverse: false },
      });
      expect(result).toEqual(mockProjects);
    });

    it('should get all projects with custom parameters', async () => {
      const mockProjects = [{ id: '1', title: 'Project 1' }];
      (mockClient.get as any).mockResolvedValueOnce(mockProjects);

      const result = await projectsApi.getProjects(5, true);

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getprojects', {
        params: { page: 5, reverse: true },
      });
      expect(result).toEqual(mockProjects);
    });
  });

  describe('getProject', () => {
    it('should get project metadata', async () => {
      const mockMetadata = {
        id: 'funk',
        title: 'Test Project',
        owner: 'user1',
      };
      (mockClient.get as any).mockResolvedValueOnce(mockMetadata);

      const result = await projectsApi.getProject('funk', 'metadata');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getproject', {
        params: { projectID: 'funk', requestType: 'metadata' },
      });
      expect(result).toEqual(mockMetadata);
    });

    it('should get project protobuf', async () => {
      const mockBuffer = new Uint8Array([1, 2, 3]);
      (mockClient.get as any).mockResolvedValueOnce(mockBuffer);

      const result = await projectsApi.getProject('funk', 'protobuf');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getproject', {
        params: { projectID: 'funk', requestType: 'protobuf' },
      });
      expect(result).toEqual(mockBuffer);
    });

    it('should get project thumbnail', async () => {
      const mockBuffer = new Uint8Array([1, 2, 3]);
      (mockClient.get as any).mockResolvedValueOnce(mockBuffer);

      const result = await projectsApi.getProject('funk', 'thumbnail');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getproject', {
        params: { projectID: 'funk', requestType: 'thumbnail' },
      });
      expect(result).toEqual(mockBuffer);
    });

    it('should get project assets', async () => {
      const mockAssets = [
        { id: 'asset1', buffer: new Uint8Array([1, 2]) },
        { id: 'asset2', buffer: new Uint8Array([3, 4]) },
      ];
      (mockClient.get as any).mockResolvedValueOnce(mockAssets);

      const result = await projectsApi.getProject('funk', 'assets');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getproject', {
        params: { projectID: 'funk', requestType: 'assets' },
      });
      expect(result).toEqual(mockAssets);
    });
  });

  describe('getProjectWrapper', () => {
    it('should get project wrapper with default safe parameter', async () => {
      const mockWrapper = {
        project: { id: 'funk', title: 'Test' },
        assets: [],
      };
      (mockClient.get as any).mockResolvedValueOnce(mockWrapper);

      const result = await projectsApi.getProjectWrapper('funk');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getprojectwrapper', {
        params: { projectId: 'funk', safe: false },
      });
      expect(result).toEqual(mockWrapper);
    });

    it('should get project wrapper with safe mode enabled', async () => {
      const mockWrapper = {
        project: { id: 'funk', title: 'Test' },
        assets: [],
      };
      (mockClient.get as any).mockResolvedValueOnce(mockWrapper);

      const result = await projectsApi.getProjectWrapper('funk', true);

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getprojectwrapper', {
        params: { projectId: 'funk', safe: true },
      });
      expect(result).toEqual(mockWrapper);
    });
  });

  describe('getFeaturedProjects', () => {
    it('should get featured projects with default page', async () => {
      const mockProjects = [{ id: '1', title: 'Featured 1' }];
      (mockClient.get as any).mockResolvedValueOnce(mockProjects);

      const result = await projectsApi.getFeaturedProjects();

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getfeaturedprojects', {
        params: { page: 0 },
      });
      expect(result).toEqual(mockProjects);
    });

    it('should get featured projects with custom page', async () => {
      const mockProjects = [{ id: '1', title: 'Featured 1' }];
      (mockClient.get as any).mockResolvedValueOnce(mockProjects);

      const result = await projectsApi.getFeaturedProjects(3);

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getfeaturedprojects', {
        params: { page: 3 },
      });
      expect(result).toEqual(mockProjects);
    });
  });

  describe('getFrontPage', () => {
    it('should get front page projects', async () => {
      const mockFrontPage = {
        featured: [],
        trending: [],
        recent: [],
      };
      (mockClient.get as any).mockResolvedValueOnce(mockFrontPage);

      const result = await projectsApi.getFrontPage();

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/frontpage');
      expect(result).toEqual(mockFrontPage);
    });
  });

  describe('getRemixes', () => {
    it('should get project remixes', async () => {
      const mockRemixes = [{ id: '1', title: 'Remix 1' }];
      (mockClient.get as any).mockResolvedValueOnce(mockRemixes);

      const params = { projectID: 'funk', page: 0 };
      const result = await projectsApi.getRemixes(params);

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getremixes', {
        params,
      });
      expect(result).toEqual(mockRemixes);
    });
  });

  describe('getRandomProject', () => {
    it('should get a random project', async () => {
      const mockProject = { id: 'funk', title: 'Random Project' };
      (mockClient.get as any).mockResolvedValueOnce(mockProject);

      const result = await projectsApi.getRandomProject();

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/getrandomproject');
      expect(result).toEqual(mockProject);
    });
  });

  describe('canViewProjects', () => {
    it('should check if project viewing is enabled', async () => {
      const mockResponse = { viewing: true };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await projectsApi.canViewProjects();

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/projects/canviewprojects');
      expect(result).toBe(true);
    });
  });
});
