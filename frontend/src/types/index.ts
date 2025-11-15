export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface UserAnswer {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
}

export interface QuizResult {
  quizId: string;
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  answers: UserAnswer[];
  feedback: string;
}

export interface User {
  id: string;
  username: string;
  createdAt: Date;
}

export interface UserProgress {
  userId: string;
  quizzesCompleted: number;
  totalAttempts: number;
  averageScore: number;
  lastActivityAt: Date;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  answers: number[];
  score: number;
  percentage: number;
  completedAt: Date;
}

