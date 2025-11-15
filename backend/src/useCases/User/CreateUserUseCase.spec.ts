import { describe, it, expect } from 'vitest';
import { CreateUserUseCase } from './CreateUserUseCase';
import { StorageProvider } from '@/providers/User';

describe('CreateUserUseCase', () => {
  describe('execute', () => {
    it('should create a user with valid username', () => {
      const useCase = new CreateUserUseCase();
      const username = 'testuser';
      const user = useCase.execute(username);

      expect(user).toBeDefined();
      expect(user.username).toBe(username);
      expect(user.id).toBeDefined();
      expect(user.createdAt).toBeInstanceOf(Date);
    });

    it('should generate unique user ID', () => {
      const useCase = new CreateUserUseCase();
      const user1 = useCase.execute('user1');
      const user2 = useCase.execute('user2');

      expect(user1.id).not.toBe(user2.id);
      expect(typeof user1.id).toBe('string');
      expect(user1.id.length).toBeGreaterThan(0);
    });

    it('should save user to storage', () => {
      const useCase = new CreateUserUseCase();
      const username = 'storeduser';
      const user = useCase.execute(username);

      const retrievedUser = StorageProvider.getUser(user.id);
      expect(retrievedUser).toBeDefined();
      expect(retrievedUser?.username).toBe(username);
      expect(retrievedUser?.id).toBe(user.id);
    });

    it('should handle special characters in username', () => {
      const useCase = new CreateUserUseCase();
      const username = 'User-123_Test@Email';
      const user = useCase.execute(username);

      expect(user.username).toBe(username);
    });

    it('should handle empty username', () => {
      const useCase = new CreateUserUseCase();
      const user = useCase.execute('');

      expect(user.username).toBe('');
      expect(user.id).toBeDefined();
    });

    it('should set createdAt to current date', () => {
      const useCase = new CreateUserUseCase();
      const beforeCreation = new Date();
      const user = useCase.execute('timetest');
      const afterCreation = new Date();

      expect(user.createdAt.getTime()).toBeGreaterThanOrEqual(beforeCreation.getTime());
      expect(user.createdAt.getTime()).toBeLessThanOrEqual(afterCreation.getTime());
    });

    it('should allow creating users with same username but different IDs', () => {
      const useCase = new CreateUserUseCase();
      const username = 'duplicate';
      const user1 = useCase.execute(username);
      const user2 = useCase.execute(username);

      expect(user1.username).toBe(user2.username);
      expect(user1.id).not.toBe(user2.id);
    });
  });
});

