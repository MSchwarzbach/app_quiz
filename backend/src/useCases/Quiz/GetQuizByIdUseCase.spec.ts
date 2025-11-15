import { describe, it, expect } from 'vitest';
import { GetQuizByIdUseCase } from './GetQuizByIdUseCase';

describe('GetQuizByIdUseCase', () => {
  describe('execute', () => {
    it('should return a quiz when valid ID is provided', () => {
      const useCase = new GetQuizByIdUseCase();
      const quiz = useCase.execute('agent-fundamentals');

      expect(quiz).toBeDefined();
      expect(quiz).not.toBeNull();
      expect(quiz?.id).toBe('agent-fundamentals');
    });

    it('should return quiz with correct structure', () => {
      const useCase = new GetQuizByIdUseCase();
      const quiz = useCase.execute('prompt-engineering');

      expect(quiz).toHaveProperty('id');
      expect(quiz).toHaveProperty('title');
      expect(quiz).toHaveProperty('description');
      expect(quiz).toHaveProperty('questions');
      expect(Array.isArray(quiz?.questions)).toBe(true);
    });

    it('should return quiz with all questions', () => {
      const useCase = new GetQuizByIdUseCase();
      const quiz = useCase.execute('model-selection');

      expect(quiz?.questions.length).toBeGreaterThan(0);
      quiz?.questions.forEach((question) => {
        expect(question).toHaveProperty('id');
        expect(question).toHaveProperty('question');
        expect(question).toHaveProperty('options');
        expect(question).toHaveProperty('correctAnswer');
        expect(question).toHaveProperty('explanation');
      });
    });

    it('should return null for invalid quiz ID', () => {
      const useCase = new GetQuizByIdUseCase();
      const quiz = useCase.execute('non-existent-quiz');

      expect(quiz).toBeNull();
    });

    it('should return null for empty quiz ID', () => {
      const useCase = new GetQuizByIdUseCase();
      const quiz = useCase.execute('');

      expect(quiz).toBeNull();
    });

    it('should return different quizzes for different IDs', () => {
      const useCase = new GetQuizByIdUseCase();
      const quiz1 = useCase.execute('agent-fundamentals');
      const quiz2 = useCase.execute('prompt-engineering');

      expect(quiz1?.id).not.toBe(quiz2?.id);
      expect(quiz1?.title).not.toBe(quiz2?.title);
    });
  });
});

