import { StorageProvider } from '@/providers/User';
import type { IUser } from '@/models/User';
import type { ICreateUserUseCase } from './ICreateUserUseCase';
import { v4 as uuidv4 } from 'uuid';

export class CreateUserUseCase implements ICreateUserUseCase {
  execute(username: string): IUser {
    const user: IUser = {
      id: uuidv4(),
      username,
      createdAt: new Date(),
    };

    StorageProvider.saveUser(user);
    return user;
  }
}

