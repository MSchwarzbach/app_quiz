import { StorageProvider } from '@/providers/User';
import type { IUserProgress } from '@/models/User';
import type { IGetUserProgressUseCase } from './IGetUserProgressUseCase';

export class GetUserProgressUseCase implements IGetUserProgressUseCase {
  execute(userId: string): IUserProgress | null {
    const progress = StorageProvider.getUserProgress(userId);
    return progress || null;
  }
}

