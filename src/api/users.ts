import type { ApiClient } from './client';
import type {
  UserProfile,
  UserIdResponse,
  UsernameResponse,
  UserExistsResponse,
  IsBannedResponse,
  FollowersResponse,
  FollowingResponse,
  UserCustomization,
} from '../types/user';
import type { ProjectCountResponse } from '../types/project';

export class UsersApi {
  constructor(private client: ApiClient) {}

  /**
   * Get user profile
   */
  async getProfile(target: string): Promise<UserProfile> {
    return this.client.get<UserProfile>('/api/v1/users/profile', {
      params: { target },
    });
  }

  /**
   * Get user ID by username
   */
  async getUserId(username: string): Promise<string> {
    const response = await this.client.get<UserIdResponse>('/api/v1/users/getid', {
      params: { username },
    });
    return response.id;
  }

  /**
   * Get username by ID
   */
  async getUsername(ID: string): Promise<string> {
    const response = await this.client.get<UsernameResponse>('/api/v1/users/getusername', {
      params: { ID },
    });
    return response.username;
  }

  /**
   * Check if user exists
   */
  async userExists(username: string): Promise<boolean> {
    const response = await this.client.get<UserExistsResponse>('/api/v1/users/userexists', {
      params: { username },
    });
    return response.exists;
  }

  /**
   * Check if user is banned
   */
  async isBanned(username: string): Promise<boolean> {
    const response = await this.client.get<IsBannedResponse>('/api/v1/users/isBanned', {
      params: { username },
    });
    return response.isBanned;
  }

  /**
   * Get user's followers
   */
  async getFollowers(target: string, page: number = 0): Promise<string[]> {
    const response = await this.client.get<FollowersResponse>('/api/v1/users/getfollowers', {
      params: { target, page },
    });
    return response.followers;
  }

  /**
   * Get users that a user is following
   */
  async getFollowing(target: string, page: number = 0): Promise<string[]> {
    const response = await this.client.get<FollowingResponse>('/api/v1/users/getfollowing', {
      params: { target, page },
    });
    return response.following;
  }

  /**
   * Get user customization (only donators)
   */
  async getCustomization(target: string): Promise<UserCustomization> {
    return this.client.get<UserCustomization>('/api/v1/users/customization/getCustomization', {
      params: { target },
    });
  }

  /**
   * Get project count of a user
   */
  async getProjectCountOfUser(target: string): Promise<number> {
    const response = await this.client.post<ProjectCountResponse>('/api/v1/users/getprojectcountofuser', {
      body: { target },
    });
    return response.count;
  }

  /**
   * Get user's profile picture URL
   */
  getProfilePictureUrl(username: string): string {
    return `${this.client['baseUrl']}/api/v1/users/getpfp?username=${encodeURIComponent(username)}`;
  }
}