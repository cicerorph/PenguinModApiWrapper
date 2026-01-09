import { describe, it, expect, vi, beforeEach } from 'vitest';
import { UsersApi } from '../src/api/users';
import { ApiClient } from '../src/api/client';

describe('UsersApi', () => {
  let usersApi: UsersApi;
  let mockClient: ApiClient;

  beforeEach(() => {
    mockClient = {
      get: vi.fn(),
      post: vi.fn(),
      baseUrl: 'https://projects.penguinmod.com',
    } as any;
    usersApi = new UsersApi(mockClient);
  });

  describe('getProfile', () => {
    it('should get user profile', async () => {
      const mockProfile = {
        id: '123',
        username: 'mubilop',
        bio: 'Test bio',
      };
      (mockClient.get as any).mockResolvedValueOnce(mockProfile);

      const result = await usersApi.getProfile('mubilop');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/users/profile', {
        params: { target: 'mubilop' },
      });
      expect(result).toEqual(mockProfile);
    });
  });

  describe('getUserId', () => {
    it('should get user ID by username', async () => {
      const mockResponse = { id: '123' };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await usersApi.getUserId('mubilop');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/users/getid', {
        params: { username: 'mubilop' },
      });
      expect(result).toBe('123');
    });
  });

  describe('getUsername', () => {
    it('should get username by ID', async () => {
      const mockResponse = { username: 'mubilop' };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await usersApi.getUsername('01JQXCTBQ275MT2HGDY8BBG6SQ');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/users/getusername', {
        params: { ID: '01JQXCTBQ275MT2HGDY8BBG6SQ' },
      });
      expect(result).toBe('mubilop');
    });
  });

  describe('userExists', () => {
    it('should check if user exists', async () => {
      const mockResponse = { exists: true };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await usersApi.userExists('mubilop');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/users/userexists', {
        params: { username: 'mubilop' },
      });
      expect(result).toBe(true);
    });
  });

  describe('isBanned', () => {
    it('should check if user is banned', async () => {
      const mockResponse = { isBanned: false };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await usersApi.isBanned('mubilop');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/users/isBanned', {
        params: { username: 'mubilop' },
      });
      expect(result).toBe(false);
    });
  });

  describe('getFollowers', () => {
    it('should get user followers with default page', async () => {
      const mockResponse = {
        followers: ['user1', 'user2'],
      };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await usersApi.getFollowers('mubilop');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/users/getfollowers', {
        params: { target: 'mubilop', page: 0 },
      });
      expect(result).toEqual(['user1', 'user2']);
    });

    it('should get user followers with custom page', async () => {
      const mockResponse = {
        followers: ['user3', 'user4'],
      };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await usersApi.getFollowers('mubilop', 2);

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/users/getfollowers', {
        params: { target: 'mubilop', page: 2 },
      });
      expect(result).toEqual(['user3', 'user4']);
    });
  });

  describe('getFollowing', () => {
    it('should get users that a user is following with default page', async () => {
      const mockResponse = {
        following: ['user1', 'user2'],
      };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await usersApi.getFollowing('mubilop');

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/users/getfollowing', {
        params: { target: 'mubilop', page: 0 },
      });
      expect(result).toEqual(['user1', 'user2']);
    });

    it('should get users that a user is following with custom page', async () => {
      const mockResponse = {
        following: ['user3', 'user4'],
      };
      (mockClient.get as any).mockResolvedValueOnce(mockResponse);

      const result = await usersApi.getFollowing('mubilop', 1);

      expect(mockClient.get).toHaveBeenCalledWith('/api/v1/users/getfollowing', {
        params: { target: 'mubilop', page: 1 },
      });
      expect(result).toEqual(['user3', 'user4']);
    });
  });

  describe('getCustomization', () => {
    it('should get user customization', async () => {
      const mockCustomization = {
        banner: 'banner-url',
        theme: 'dark',
      };
      (mockClient.get as any).mockResolvedValueOnce(mockCustomization);

      const result = await usersApi.getCustomization('mubilop');

      expect(mockClient.get).toHaveBeenCalledWith(
        '/api/v1/users/customization/getCustomization',
        {
          params: { target: 'mubilop' },
        }
      );
      expect(result).toEqual(mockCustomization);
    });
  });

  describe('getProjectCountOfUser', () => {
    it('should get project count of a user', async () => {
      const mockResponse = { count: 42 };
      (mockClient.post as any).mockResolvedValueOnce(mockResponse);

      const result = await usersApi.getProjectCountOfUser('mubilop');

      expect(mockClient.post).toHaveBeenCalledWith('/api/v1/users/getprojectcountofuser', {
        body: { target: 'mubilop' },
      });
      expect(result).toBe(42);
    });
  });

  describe('getProfilePictureUrl', () => {
    it('should return profile picture URL', () => {
      const result = usersApi.getProfilePictureUrl('mubilop');

      expect(result).toBe(
        'https://projects.penguinmod.com/api/v1/users/getpfp?username=mubilop'
      );
    });

    it('should encode special characters in username', () => {
      const result = usersApi.getProfilePictureUrl('test user!@#');

      expect(result).toBe(
        'https://projects.penguinmod.com/api/v1/users/getpfp?username=test%20user!%40%23'
      );
    });
  });
});
