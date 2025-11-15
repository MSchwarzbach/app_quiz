import type { IQuizAttempt } from '@/models/Quiz';
import type { IUser, IUserProgress } from '@/models/User';

export class StorageProvider {
  private static users: Map<string, IUser> = new Map();
  private static attempts: Map<string, IQuizAttempt[]> = new Map();

  static saveUser(user: IUser): void {
    this.users.set(user.id, user);
  }

  static getUser(userId: string): IUser | undefined {
    return this.users.get(userId);
  }

  static saveQuizAttempt(attempt: IQuizAttempt): void {
    const userAttempts = this.attempts.get(attempt.userId) || [];
    userAttempts.push(attempt);
    this.attempts.set(attempt.userId, userAttempts);
  }

  static getUserAttempts(userId: string): IQuizAttempt[] {
    return this.attempts.get(userId) || [];
  }

  static getUserProgress(userId: string): IUserProgress | undefined {
    const user = this.getUser(userId);
    if (!user) {
      return undefined;
    }

    const attempts = this.getUserAttempts(userId);
    if (attempts.length === 0) {
      return {
        userId,
        quizzesCompleted: 0,
        totalAttempts: 0,
        averageScore: 0,
        lastActivityAt: user.createdAt,
      };
    }

    const uniqueQuizzes = new Set(attempts.map((a) => a.quizId));
    const totalScore = attempts.reduce((sum, a) => sum + a.percentage, 0);
    const lastAttempt = attempts[attempts.length - 1];

    return {
      userId,
      quizzesCompleted: uniqueQuizzes.size,
      totalAttempts: attempts.length,
      averageScore: Math.round(totalScore / attempts.length),
      lastActivityAt: lastAttempt.completedAt,
    };
  }

  static getQuizAttempts(userId: string, quizId: string): IQuizAttempt[] {
    const userAttempts = this.getUserAttempts(userId);
    return userAttempts.filter((attempt) => attempt.quizId === quizId);
  }
}

