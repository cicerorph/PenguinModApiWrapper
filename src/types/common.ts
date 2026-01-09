export interface ErrorResponse {
  error: string;
}

export type Badge = 
    | 'owner'
    | 'developer'
    | 'contributor'
    | 'admin'
    | 'verifiedofficial'
    | 'verified'
    | 'partner'
    | 'penguinmodanniversary3'
    | 'penguinmodanniversary3qualifiers'
    | 'penguinmodanniversary3winners'
    | 'superhero'
    | 'supervillain'
    | 'studiopenguinjamwinner'
    | 'penguinjamplatinum'
    | 'penguinjamobsidian'
    | 'penguinjamgold'
    | 'penguinjamsilver'
    | 'penguinjambronze'
    | 'eventwinner'
    | 'participant'
    | 'donator'
    | 'translator'
    | 'extension_developer'
    | 'vulnerability_report'
    | 'bugreportbeta'
    | 'betatester'
    | 'birthday'
    | 'modfrontpaged'
    | 'multifeature'
    | 'featured_studio_creator'
    | 'featured_creator'
    | 'large_studio'
    | 'votes_many'
    | 'likes_many'
    | 'followers_many'
    | 'extensions'
    | 'moderator';

export interface RequestConfig {
  params?: Record<string, string | number | boolean | undefined>;
  body?: Record<string, unknown> | FormData;
  headers?: Record<string, string>;
}

export interface PenguinModApiConfig {
  baseUrl?: string;
  token?: string;
}