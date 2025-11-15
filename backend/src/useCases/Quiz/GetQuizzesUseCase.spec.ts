import { describe, it, expect } from 'vitest';
import { GetQuizzesUseCase } from './GetQuizzesUseCase';

describe('GetQuizzesUseCase', () => {
  const EXPECTED_QUIZ_COUNT = 3;

  it('should return all available quizzes', () => {
    const useCase = new GetQuizzesUseCase();
    const quizzes = useCase.execute();

    expect(quizzes).toBeDefined();
    expect(Array.isArray(quizzes)).toBe(true);
    expect(quizzes.length).toBeGreaterThan(0);
  });

  it('should return exactly 3 quizzes', () => {
    const useCase = new GetQuizzesUseCase();
    const quizzes = useCase.execute();

    expect(quizzes.length).toBe(EXPECTED_QUIZ_COUNT);
  });

  it('should return quizzes with correct structure', () => {
    const useCase = new GetQuizzesUseCase();
    const quizzes = useCase.execute();

    quizzes.forEach((quiz) => {
      expect(quiz).toHaveProperty('id');
      expect(quiz).toHaveProperty('title');
      expect(quiz).toHaveProperty('description');
      expect(quiz).toHaveProperty('questions');
      expect(Array.isArray(quiz.questions)).toBe(true);
    });
  });

  it('should return quizzes with questions', () => {
    const useCase = new GetQuizzesUseCase();
    const quizzes = useCase.execute();

    quizzes.forEach((quiz) => {
      expect(quiz.questions.length).toBeGreaterThan(0);
      
      quiz.questions.forEach((question) => {
        expect(question).toHaveProperty('id');
        expect(question).toHaveProperty('question');
        expect(question).toHaveProperty('options');
        expect(question).toHaveProperty('correctAnswer');
        expect(question).toHaveProperty('explanation');
        expect(Array.isArray(question.options)).toBe(true);
        expect(question.options.length).toBe(4);
      });
    });
  });
});

