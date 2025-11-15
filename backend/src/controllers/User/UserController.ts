import type { Request, Response } from 'express';
import type { ICreateUserUseCase, IGetUserProgressUseCase } from '@/useCases/User';
import { Messages } from '@/constants';

export class UserController {
  constructor(
    private readonly createUserUseCase: ICreateUserUseCase,
    private readonly getUserProgressUseCase: IGetUserProgressUseCase
  ) {}

  async createUser(req: Request, res: Response): Promise<void> {
    try {
      const { username } = req.body;

      const validationError = this.validateUsername(username);
      if (validationError) {
        res.status(400).json(validationError);
        return;
      }

      const user = this.createUserUseCase.execute(username);

      res.status(201).json({
        success: true,
        message: Messages.SUCCESS.USER_CREATED,
        data: user,
      });
    } catch (error) {
      this.handleError(res, error);
    }
  }

  async getUserProgress(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;

      const validationError = this.validateUserId(userId);
      if (validationError) {
        res.status(400).json(validationError);
        return;
      }

      const progress = this.getUserProgressUseCase.execute(userId);

      if (!progress) {
        res.status(404).json({
          success: false,
          message: Messages.ERROR.USER_NOT_FOUND,
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: Messages.SUCCESS.PROGRESS_RETRIEVED,
        data: progress,
      });
    } catch (error) {
      this.handleError(res, error);
    }
  }

  private validateUsername(username: unknown): object | null {
    if (!username || typeof username !== 'string') {
      return {
        success: false,
        message: Messages.ERROR.INVALID_USER_ID,
      };
    }
    return null;
  }

  private validateUserId(userId: string | undefined): object | null {
    if (!userId) {
      return {
        success: false,
        message: Messages.ERROR.INVALID_USER_ID,
      };
    }
    return null;
  }

  private handleError(res: Response, error: unknown): void {
    res.status(500).json({
      success: false,
      message: Messages.ERROR.INTERNAL_SERVER_ERROR,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

