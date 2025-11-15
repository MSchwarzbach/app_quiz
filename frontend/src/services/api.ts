import type { Quiz, QuizResult, User, UserProgress } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

export const api = {
  // Quiz endpoints
  async getAllQuizzes(): Promise<Quiz[]> {
    const response = await fetch(`${API_BASE_URL}/quizzes`);
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Failed to fetch quizzes');
    }
    
    return data.data;
  },

  async getQuizById(quizId: string): Promise<Quiz> {
    const response = await fetch(`${API_BASE_URL}/quizzes/${quizId}`);
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Failed to fetch quiz');
    }
    
    return data.data;
  },

  async submitQuiz(quizId: string, userId: string, answers: number[]): Promise<QuizResult> {
    const response = await fetch(`${API_BASE_URL}/quizzes/${quizId}/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId, answers }),
    });
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Failed to submit quiz');
    }
    
    return data.data;
  },

  // User endpoints
  async createUser(username: string): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username }),
    });
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Failed to create user');
    }
    
    return data.data;
  },

  async getUserProgress(userId: string): Promise<UserProgress> {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/progress`);
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Failed to fetch user progress');
    }
    
    return data.data;
  },
};

