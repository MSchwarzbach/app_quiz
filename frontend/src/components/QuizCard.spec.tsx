import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QuizCard } from './QuizCard';
import type { Quiz } from '../types';

// Helper function to render component with router
const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('QuizCard', () => {
  const mockQuiz: Quiz = {
    id: 'test-quiz',
    title: 'Test Quiz Title',
    description: 'This is a test quiz description',
    questions: [
      {
        id: 1,
        question: 'Question 1',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 0,
        explanation: 'Explanation 1',
      },
      {
        id: 2,
        question: 'Question 2',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 1,
        explanation: 'Explanation 2',
      },
    ],
  };

  describe('rendering', () => {
    it('should display quiz title', () => {
      renderWithRouter(<QuizCard quiz={mockQuiz} />);
      
      expect(screen.getByText('Test Quiz Title')).toBeInTheDocument();
    });

    it('should display quiz description', () => {
      renderWithRouter(<QuizCard quiz={mockQuiz} />);
      
      expect(screen.getByText('This is a test quiz description')).toBeInTheDocument();
    });

    it('should display number of questions', () => {
      renderWithRouter(<QuizCard quiz={mockQuiz} />);
      
      expect(screen.getByText('2 Questions')).toBeInTheDocument();
    });

    it('should display Start Quiz button', () => {
      renderWithRouter(<QuizCard quiz={mockQuiz} />);
      
      const button = screen.getByRole('link', { name: /start quiz/i });
      expect(button).toBeInTheDocument();
    });
  });

  describe('navigation', () => {
    it('should have correct link to quiz page', () => {
      renderWithRouter(<QuizCard quiz={mockQuiz} />);
      
      const link = screen.getByRole('link', { name: /start quiz/i });
      expect(link).toHaveAttribute('href', '/quiz/test-quiz');
    });

    it('should use quiz id in the link', () => {
      const anotherQuiz = { ...mockQuiz, id: 'another-quiz-id' };
      renderWithRouter(<QuizCard quiz={anotherQuiz} />);
      
      const link = screen.getByRole('link', { name: /start quiz/i });
      expect(link).toHaveAttribute('href', '/quiz/another-quiz-id');
    });
  });

  describe('question count', () => {
    it('should handle single question', () => {
      const singleQuestionQuiz = {
        ...mockQuiz,
        questions: [mockQuiz.questions[0]],
      };
      renderWithRouter(<QuizCard quiz={singleQuestionQuiz} />);
      
      expect(screen.getByText('1 Questions')).toBeInTheDocument();
    });

    it('should handle many questions', () => {
      const manyQuestions = Array(15).fill(mockQuiz.questions[0]);
      const manyQuestionsQuiz = {
        ...mockQuiz,
        questions: manyQuestions,
      };
      renderWithRouter(<QuizCard quiz={manyQuestionsQuiz} />);
      
      expect(screen.getByText('15 Questions')).toBeInTheDocument();
    });
  });

  describe('structure', () => {
    it('should have correct CSS classes', () => {
      const { container } = renderWithRouter(<QuizCard quiz={mockQuiz} />);
      
      expect(container.querySelector('.quiz-card')).toBeInTheDocument();
      expect(container.querySelector('.card')).toBeInTheDocument();
      expect(container.querySelector('.quiz-description')).toBeInTheDocument();
      expect(container.querySelector('.quiz-card-footer')).toBeInTheDocument();
      expect(container.querySelector('.badge')).toBeInTheDocument();
      expect(container.querySelector('.badge-primary')).toBeInTheDocument();
    });

    it('should render all main sections', () => {
      const { container } = renderWithRouter(<QuizCard quiz={mockQuiz} />);
      
      expect(container.querySelector('h3')).toBeInTheDocument();
      expect(container.querySelector('.quiz-description')).toBeInTheDocument();
      expect(container.querySelector('.quiz-card-footer')).toBeInTheDocument();
    });
  });

  describe('different quiz data', () => {
    it('should render different quizzes correctly', () => {
      const quiz1: Quiz = {
        id: 'quiz-1',
        title: 'Agent Fundamentals',
        description: 'Learn about AI agents',
        questions: Array(10).fill(mockQuiz.questions[0]),
      };

      const { rerender } = renderWithRouter(<QuizCard quiz={quiz1} />);
      
      expect(screen.getByText('Agent Fundamentals')).toBeInTheDocument();
      expect(screen.getByText('Learn about AI agents')).toBeInTheDocument();
      expect(screen.getByText('10 Questions')).toBeInTheDocument();

      const quiz2: Quiz = {
        id: 'quiz-2',
        title: 'Prompt Engineering',
        description: 'Master prompt crafting',
        questions: Array(5).fill(mockQuiz.questions[0]),
      };

      rerender(
        <BrowserRouter>
          <QuizCard quiz={quiz2} />
        </BrowserRouter>
      );
      
      expect(screen.getByText('Prompt Engineering')).toBeInTheDocument();
      expect(screen.getByText('Master prompt crafting')).toBeInTheDocument();
      expect(screen.getByText('5 Questions')).toBeInTheDocument();
    });
  });
});

