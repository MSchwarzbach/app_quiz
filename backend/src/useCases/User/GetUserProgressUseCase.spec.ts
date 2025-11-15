import { describe, it, expect, beforeEach } from 'vitest';
import { GetUserProgressUseCase } from './GetUserProgressUseCase';
import { CreateUserUseCase } from './CreateUserUseCase';
import { SubmitQuizUseCase } from '@/useCases/Quiz';
import { PerformanceFeedbackStrategy } from '@/strategies';

describe('GetUserProgressUseCase', () => {
  let getUserProgressUseCase: GetUserProgressUseCase;
  let createUserUseCase: CreateUserUseCase;
  let submitQuizUseCase: SubmitQuizUseCase;

  beforeEach(() => {
    getUserProgressUseCase = new GetUserProgressUseCase();
    createUserUseCase = new CreateUserUseCase();
    submitQuizUseCase = new SubmitQuizUseCase(new PerformanceFeedbackStrategy());
  });

  describe('execute', () => {
    it('should return null for non-existent user', () => {
      const progress = getUserProgressUseCase.execute('non-existent-user-id');

      expect(progress).toBeNull();
    });

    it('should return progress for existing user with no attempts', () => {
      const user = createUserUseCase.execute('newuser');
      const progress = getUserProgressUseCase.execute(user.id);

      expect(progress).toBeDefined();
      expect(progress?.userId).toBe(user.id);
      expect(progress?.quizzesCompleted).toBe(0);
      expect(progress?.totalAttempts).toBe(0);
      expect(progress?.averageScore).toBe(0);
    });

    it('should return progress after user completes a quiz', () => {
      const user = createUserUseCase.execute('quizuser');
      const answers = [1, 1, 1, 2, 1]; // Correct answers for agent-fundamentals
      
      submitQuizUseCase.execute('agent-fundamentals', user.id, answers);
      const progress = getUserProgressUseCase.execute(user.id);

      expect(progress?.quizzesCompleted).toBe(1);
      expect(progress?.totalAttempts).toBe(1);
      expect(progress?.averageScore).toBe(100);
    });

    it('should track multiple quiz attempts', () => {
      const user = createUserUseCase.execute('multiuser');
      
      // First attempt
      submitQuizUseCase.execute('agent-fundamentals', user.id, [1, 1, 1, 2, 1]); // 100%
      // Second attempt (different quiz)
      submitQuizUseCase.execute('prompt-engineering', user.id, [1, 1, 1, 1, 1]); // 100%
      // Third attempt (retake)
      submitQuizUseCase.execute('agent-fundamentals', user.id, [0, 0, 0, 0, 0]); // 0%

      const progress = getUserProgressUseCase.execute(user.id);

      expect(progress?.quizzesCompleted).toBe(2); // 2 unique quizzes
      expect(progress?.totalAttempts).toBe(3); // 3 total attempts
    });

    it('should calculate correct average score', () => {
      const user = createUserUseCase.execute('avguser');
      
      // 100%, 80%, 60% = 240 / 3 = 80 average
      submitQuizUseCase.execute('agent-fundamentals', user.id, [1, 1, 1, 2, 1]); // 100%
      submitQuizUseCase.execute('prompt-engineering', user.id, [1, 1, 1, 1, 0]); // 80%
      submitQuizUseCase.execute('model-selection', user.id, [1, 1, 1, 0, 0]); // 60%

      const progress = getUserProgressUseCase.execute(user.id);

      expect(progress?.averageScore).toBe(80);
    });

    it('should update lastActivityAt after quiz attempts', () => {
      const user = createUserUseCase.execute('activityuser');
      const beforeSubmit = new Date();
      
      submitQuizUseCase.execute('agent-fundamentals', user.id, [1, 1, 1, 2, 1]);
      
      const progress = getUserProgressUseCase.execute(user.id);
      const afterSubmit = new Date();

      expect(progress?.lastActivityAt).toBeDefined();
      expect(progress?.lastActivityAt.getTime()).toBeGreaterThanOrEqual(beforeSubmit.getTime());
      expect(progress?.lastActivityAt.getTime()).toBeLessThanOrEqual(afterSubmit.getTime());
    });

    it('should have all required progress fields', () => {
      const user = createUserUseCase.execute('fielduser');
      const progress = getUserProgressUseCase.execute(user.id);

      expect(progress).toHaveProperty('userId');
      expect(progress).toHaveProperty('quizzesCompleted');
      expect(progress).toHaveProperty('totalAttempts');
      expect(progress).toHaveProperty('averageScore');
      expect(progress).toHaveProperty('lastActivityAt');
    });

    it('should return null for empty user ID', () => {
      const progress = getUserProgressUseCase.execute('');

      expect(progress).toBeNull();
    });
  });
});

