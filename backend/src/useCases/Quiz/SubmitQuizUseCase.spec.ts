import { describe, it, expect, beforeEach } from 'vitest';
import { SubmitQuizUseCase } from './SubmitQuizUseCase';
import { PerformanceFeedbackStrategy } from '@/strategies';
import { StorageProvider } from '@/providers/User';
import { Messages } from '@/constants';

describe('SubmitQuizUseCase', () => {
  let useCase: SubmitQuizUseCase;
  const feedbackStrategy = new PerformanceFeedbackStrategy();
  const validQuizId = 'agent-fundamentals';
  const validUserId = 'test-user-123';

  beforeEach(() => {
    useCase = new SubmitQuizUseCase(feedbackStrategy);
  });

  describe('execute', () => {
    it('should return quiz result for valid submission', () => {
      const answers = [1, 1, 1, 2, 1]; // 5 questions
      const result = useCase.execute(validQuizId, validUserId, answers);

      expect(result).not.toBeNull();
      expect(result?.quizId).toBe(validQuizId);
      expect(result?.totalQuestions).toBe(5);
      expect(result?.correctAnswers).toBeGreaterThanOrEqual(0);
      expect(result?.percentage).toBeGreaterThanOrEqual(0);
      expect(result?.percentage).toBeLessThanOrEqual(100);
      expect(result?.answers).toHaveLength(5);
      expect(result?.feedback).toBeDefined();
    });

    it('should calculate correct score for all correct answers', () => {
      // Correct answers for agent-fundamentals: [1, 1, 1, 2, 1]
      const correctAnswers = [1, 1, 1, 2, 1];
      const result = useCase.execute(validQuizId, validUserId, correctAnswers);

      expect(result?.correctAnswers).toBe(5);
      expect(result?.percentage).toBe(100);
      expect(result?.feedback).toBe(Messages.FEEDBACK.EXCELLENT);
    });

    it('should calculate correct score for all incorrect answers', () => {
      const incorrectAnswers = [0, 0, 0, 0, 0];
      const result = useCase.execute(validQuizId, validUserId, incorrectAnswers);

      expect(result?.correctAnswers).toBe(0);
      expect(result?.percentage).toBe(0);
      expect(result?.feedback).toBe(Messages.FEEDBACK.NEEDS_REVIEW);
    });

    it('should calculate correct score for partial correct answers', () => {
      const partialAnswers = [1, 1, 1, 0, 0]; // 3 correct out of 5
      const result = useCase.execute(validQuizId, validUserId, partialAnswers);

      expect(result?.correctAnswers).toBe(3);
      expect(result?.percentage).toBe(60);
      expect(result?.feedback).toBe(Messages.FEEDBACK.KEEP_PRACTICING);
    });

    it('should mark each answer as correct or incorrect', () => {
      const answers = [1, 1, 1, 2, 1];
      const result = useCase.execute(validQuizId, validUserId, answers);

      result?.answers.forEach((answer) => {
        expect(answer).toHaveProperty('questionId');
        expect(answer).toHaveProperty('selectedAnswer');
        expect(answer).toHaveProperty('isCorrect');
        expect(typeof answer.isCorrect).toBe('boolean');
      });
    });

    it('should return null for invalid quiz ID', () => {
      const answers = [1, 1, 1, 2, 1];
      const result = useCase.execute('invalid-quiz', validUserId, answers);

      expect(result).toBeNull();
    });

    it('should return null when answers length does not match questions', () => {
      const tooFewAnswers = [1, 1, 1]; // Only 3 answers for 5 questions
      const result = useCase.execute(validQuizId, validUserId, tooFewAnswers);

      expect(result).toBeNull();
    });

    it('should return null when too many answers provided', () => {
      const tooManyAnswers = [1, 1, 1, 1, 1, 1, 1]; // 7 answers for 5 questions
      const result = useCase.execute(validQuizId, validUserId, tooManyAnswers);

      expect(result).toBeNull();
    });

    it('should save attempt to storage', () => {
      const answers = [1, 1, 1, 2, 1];
      useCase.execute(validQuizId, validUserId, answers);

      const attempts = StorageProvider.getUserAttempts(validUserId);
      expect(attempts.length).toBeGreaterThan(0);
      
      const lastAttempt = attempts[attempts.length - 1];
      expect(lastAttempt.quizId).toBe(validQuizId);
      expect(lastAttempt.userId).toBe(validUserId);
      expect(lastAttempt.answers).toEqual(answers);
    });

    it('should round percentage correctly', () => {
      // 2 out of 5 = 40%
      const answers = [1, 1, 0, 0, 0];
      const result = useCase.execute(validQuizId, validUserId, answers);

      expect(result?.percentage).toBe(40);
      expect(Number.isInteger(result?.percentage)).toBe(true);
    });

    it('should use feedback strategy for result message', () => {
      const excellentAnswers = [1, 1, 1, 2, 1]; // 100%
      const goodAnswers = [1, 1, 1, 2, 0]; // 80%
      const fairAnswers = [1, 1, 1, 0, 0]; // 60%
      const poorAnswers = [0, 0, 0, 0, 0]; // 0%

      const excellentResult = useCase.execute(validQuizId, validUserId + '1', excellentAnswers);
      const goodResult = useCase.execute(validQuizId, validUserId + '2', goodAnswers);
      const fairResult = useCase.execute(validQuizId, validUserId + '3', fairAnswers);
      const poorResult = useCase.execute(validQuizId, validUserId + '4', poorAnswers);

      expect(excellentResult?.feedback).toBe(Messages.FEEDBACK.EXCELLENT);
      expect(goodResult?.feedback).toBe(Messages.FEEDBACK.GOOD);
      expect(fairResult?.feedback).toBe(Messages.FEEDBACK.KEEP_PRACTICING);
      expect(poorResult?.feedback).toBe(Messages.FEEDBACK.NEEDS_REVIEW);
    });
  });
});

