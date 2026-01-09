import { describe, it, expect } from 'vitest';
import { PenguinModApi } from '../src/index';

describe('Integration Tests - Real API', () => {
  const api = new PenguinModApi();

  describe('MiscApi', () => {
    it('should ping the real API', async () => {
      const result = await api.misc.ping();
      expect(result).toBe('Pong!');
    }, 10000);

    it('should get real API metadata', async () => {
      const result = await api.misc.getApiMetadata();
      expect(result).toHaveProperty('version');
      expect(result).toHaveProperty('unavailable');
    }, 10000);

    it('should get real platform stats', async () => {
      const result = await api.misc.getStats();
      expect(result).toHaveProperty('userCount');
      expect(result).toHaveProperty('projectCount');
      expect(result.userCount).toBeGreaterThan(0);
      expect(result.projectCount).toBeGreaterThan(0);
    }, 15000);
  });

  describe('UsersApi', () => {
    it('should get mubilop profile', async () => {
      const result = await api.users.getProfile('mubilop');
      expect(result).toHaveProperty('username');
      expect(result.username).toBe('mubilop');
    }, 10000);

    it('should check if mubilop exists', async () => {
      const result = await api.users.userExists('mubilop');
      expect(result).toBe(true);
    }, 10000);

    it('should get mubilop user ID', async () => {
      const result = await api.users.getUserId('mubilop');
      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    }, 10000);

    it('should check if mubilop is banned', async () => {
      const result = await api.users.isBanned('mubilop');
      expect(typeof result).toBe('boolean');
      expect(result).toBe(false);
    }, 10000);

    it('should get profile picture URL', () => {
      const url = api.users.getProfilePictureUrl('mubilop');
      expect(url).toContain('mubilop');
      expect(url).toContain('/api/v1/users/getpfp');
    });
  });

  describe('ProjectsApi', () => {
    it('should get project metadata for funk', async () => {
      const result = await api.projects.getProject('funk', 'metadata');
      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('title');
    }, 10000);

    it('should search for projects', async () => {
      const result = await api.projects.searchProjects({ query: 'platformer', page: 0 });
      expect(Array.isArray(result)).toBe(true);
      if (result.length > 0) {
        expect(result[0]).toHaveProperty('id');
        expect(result[0]).toHaveProperty('title');
      }
    }, 10000);

    it('should get featured projects', async () => {
      const result = await api.projects.getFeaturedProjects(0);
      expect(Array.isArray(result)).toBe(true);
    }, 10000);

    it('should get front page', async () => {
      const result = await api.projects.getFrontPage();
      expect(result).toHaveProperty('featured');
      expect(result).toHaveProperty('voted');
      expect(result).toHaveProperty('latest');
    }, 10000);

    it('should check if can view projects', async () => {
      const result = await api.projects.canViewProjects();
      expect(typeof result).toBe('boolean');
      expect(result).toBe(true);
    }, 10000);

    it('should get a random project', async () => {
      const result = await api.projects.getRandomProject();
      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('title');
    }, 10000);
  });

  describe('InteractionsApi', () => {
    it('should get votes for funk project', async () => {
      const result = await api.interactions.getVotes('funk');
      expect(typeof result).toBe('number');
      expect(result).toBeGreaterThanOrEqual(0);
    }, 10000);

    it('should get loves for funk project', async () => {
      const result = await api.interactions.getLoves('funk');
      expect(typeof result).toBe('number');
      expect(result).toBeGreaterThanOrEqual(0);
    }, 10000);
  });
});
