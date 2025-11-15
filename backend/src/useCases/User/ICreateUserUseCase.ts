import type { IUser } from '@/models/User';

export interface ICreateUserUseCase {
  execute(username: string): IUser;
}

