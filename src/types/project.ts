export interface ProjectAuthor {
  id: string;
  username: string;
}

export interface Project {
  id: string;
  title: string;
  author: ProjectAuthor;
  instructions: string;
  notes: string;
  public: boolean;
  date: number;
  lastUpdate?: number;
  rating?: string;
  featured?: boolean;
  softRejected?: boolean;
  hardReject?: boolean;
  loves: number;
  votes: number;
  views?: number;
  impressions?: number;
  remix?: string;
  tags?: string[];
}

export interface ProjectMetadata extends Project {
  featureDate?: number;
  manuallyFeatured?: boolean;
  noFeature?: boolean;
}

export interface ProjectSearchParams {
  query?: string;
  page?: number;
  type?: string;
  reverse?: boolean;
  token?: string;
  [key: string]: string | number | boolean | undefined;
}

export interface ProjectWrapper {
  project: Uint8Array;
  assets: Array<{ id: string; buffer: Uint8Array }>;
}

export interface FrontPageResponse {
  featured: Project[];
  almostFeatured?: Project[];
  suggested?: Project[];
  latest?: Project[];
  [key: string]: Project[] | undefined;
}

export interface ProjectCountResponse {
  count: number;
}

export interface RemixesParams {
  projectID: string;
  page?: number;
  [key: string]: string | number | boolean | undefined;
}

export interface CanViewProjectsResponse {
  viewing: boolean;
}