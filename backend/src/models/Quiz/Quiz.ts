export interface IQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface IQuiz {
  id: string;
  title: string;
  description: string;
  questions: IQuestion[];
}

export interface IQuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  answers: number[];
  score: number;
  percentage: number;
  completedAt: Date;
}

export interface IUserAnswer {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
}

export interface IQuizResult {
  quizId: string;
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  answers: IUserAnswer[];
  feedback: string;
}

