import { describe, it, expect, beforeEach } from 'vitest';
import { PenguinModApi } from '../src/index';
import { ApiClient } from '../src/api/client';
import { ProjectsApi } from '../src/api/projects';
import { UsersApi } from '../src/api/users';
import { InteractionsApi } from '../src/api/interactions';
import { MiscApi } from '../src/api/misc';

describe('PenguinModApi', () => {
  let api: PenguinModApi;

  beforeEach(() => {
    api = new PenguinModApi();
  });

  describe('constructor', () => {
    it('should create instance with default configuration', () => {
      const api = new PenguinModApi();

      expect(api).toBeDefined();
      expect(api.projects).toBeInstanceOf(ProjectsApi);
      expect(api.users).toBeInstanceOf(UsersApi);
      expect(api.interactions).toBeInstanceOf(InteractionsApi);
      expect(api.misc).toBeInstanceOf(MiscApi);
    });

    it('should create instance with custom base URL', () => {
      const customUrl = 'https://custom.api.com';
      const api = new PenguinModApi({ baseUrl: customUrl });

      expect(api).toBeDefined();
      expect(api.projects).toBeInstanceOf(ProjectsApi);
      expect(api.users).toBeInstanceOf(UsersApi);
      expect(api.interactions).toBeInstanceOf(InteractionsApi);
      expect(api.misc).toBeInstanceOf(MiscApi);
    });
  });

  describe('setBaseUrl', () => {
    it('should update base URL through setBaseUrl method', () => {
      const newUrl = 'https://new.api.com';
      
      // This should not throw
      expect(() => api.setBaseUrl(newUrl)).not.toThrow();
    });
  });

  describe('API instances', () => {
    it('should have projects API instance', () => {
      expect(api.projects).toBeDefined();
      expect(api.projects).toBeInstanceOf(ProjectsApi);
    });

    it('should have users API instance', () => {
      expect(api.users).toBeDefined();
      expect(api.users).toBeInstanceOf(UsersApi);
    });

    it('should have interactions API instance', () => {
      expect(api.interactions).toBeDefined();
      expect(api.interactions).toBeInstanceOf(InteractionsApi);
    });

    it('should have misc API instance', () => {
      expect(api.misc).toBeDefined();
      expect(api.misc).toBeInstanceOf(MiscApi);
    });
  });

  describe('shared client', () => {
    it('should share the same client instance across all APIs', () => {
      // All API instances should use the same client
      const client = (api as any).client;
      expect(client).toBeInstanceOf(ApiClient);
      
      // Verify the client is shared
      expect((api.projects as any).client).toBe(client);
      expect((api.users as any).client).toBe(client);
      expect((api.interactions as any).client).toBe(client);
      expect((api.misc as any).client).toBe(client);
    });

    it('should update base URL for all APIs when setBaseUrl is called', () => {
      const newUrl = 'https://new.api.com';
      api.setBaseUrl(newUrl);

      // All APIs should use the updated base URL
      const client = (api as any).client;
      expect(client['baseUrl']).toBe(newUrl);
    });
  });
});
