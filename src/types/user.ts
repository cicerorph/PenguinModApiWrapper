import type { Badge } from './common';

export interface UserProfile {
  success: boolean;
  id: string;
  username: string;
  real_username: string;
  badges: Badge[];
  donator: boolean;
  rank: number;
  bio: string;
  myFeaturedProject: number | string;
  myFeaturedProjectTitle: number | string;
  followers: number;
  canrankup: boolean;
  privateProfile: boolean;
  canFollowingSeeProfile: boolean;
  isFollowing: boolean;
}

export interface UserIdResponse {
  id: string;
}

export interface UsernameResponse {
  username: string;
}

export interface UserExistsResponse {
  exists: boolean;
}

export interface IsBannedResponse {
  isBanned: boolean;
}

export interface UserCustomization {
  [key: string]: unknown;
}

export interface FollowersResponse {
  followers: string[];
}

export interface FollowingResponse {
  following: string[];
}