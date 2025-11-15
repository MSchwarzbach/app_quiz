import type { User, QuizResult } from '../types';

const STORAGE_KEYS = {
  USER: 'quiz_app_user',
  RESULTS: 'quiz_app_results',
} as const;

export const storage = {
  // User storage
  saveUser(user: User): void {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  getUser(): User | null {
    const userJson = localStorage.getItem(STORAGE_KEYS.USER);
    if (!userJson) return null;
    
    try {
      return JSON.parse(userJson);
    } catch {
      return null;
    }
  },

  clearUser(): void {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  // Results storage
  saveResult(result: QuizResult): void {
    const results = this.getResults();
    results.push(result);
    localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(results));
  },

  getResults(): QuizResult[] {
    const resultsJson = localStorage.getItem(STORAGE_KEYS.RESULTS);
    if (!resultsJson) return [];
    
    try {
      return JSON.parse(resultsJson);
    } catch {
      return [];
    }
  },

  getResultsByQuizId(quizId: string): QuizResult[] {
    const results = this.getResults();
    return results.filter((result) => result.quizId === quizId);
  },

  clearResults(): void {
    localStorage.removeItem(STORAGE_KEYS.RESULTS);
  },

  clearAll(): void {
    this.clearUser();
    this.clearResults();
  },
};

