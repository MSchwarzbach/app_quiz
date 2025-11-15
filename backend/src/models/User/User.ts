export interface IUser {
  id: string;
  username: string;
  createdAt: Date;
}

export interface IUserProgress {
  userId: string;
  quizzesCompleted: number;
  totalAttempts: number;
  averageScore: number;
  lastActivityAt: Date;
}

