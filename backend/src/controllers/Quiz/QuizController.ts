import type { Request, Response } from 'express';
import type { IGetQuizzesUseCase, IGetQuizByIdUseCase, ISubmitQuizUseCase } from '@/useCases/Quiz';
import { Messages } from '@/constants';

export class QuizController {
  constructor(
    private readonly getQuizzesUseCase: IGetQuizzesUseCase,
    private readonly getQuizByIdUseCase: IGetQuizByIdUseCase,
    private readonly submitQuizUseCase: ISubmitQuizUseCase
  ) {}

  async getAllQuizzes(req: Request, res: Response): Promise<void> {
    try {
      const quizzes = this.getQuizzesUseCase.execute();
      res.status(200).json({
        success: true,
        message: Messages.SUCCESS.QUIZ_LIST_RETRIEVED,
        data: quizzes,
      });
    } catch (error) {
      this.handleError(res, error);
    }
  }

  async getQuizById(req: Request, res: Response): Promise<void> {
    try {
      const { quizId } = req.params;

      const validationError = this.validateQuizId(quizId);
      if (validationError) {
        res.status(400).json(validationError);
        return;
      }

      const quiz = this.getQuizByIdUseCase.execute(quizId);

      if (!quiz) {
        res.status(404).json({
          success: false,
          message: Messages.ERROR.QUIZ_NOT_FOUND,
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: Messages.SUCCESS.QUIZ_RETRIEVED,
        data: quiz,
      });
    } catch (error) {
      this.handleError(res, error);
    }
  }

  private validateQuizId(quizId: string | undefined): object | null {
    if (!quizId) {
      return {
        success: false,
        message: Messages.ERROR.INVALID_QUIZ_ID,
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

  async submitQuiz(req: Request, res: Response): Promise<void> {
    try {
      const { quizId } = req.params;
      const { userId, answers } = req.body;

      const validationError = this.validateSubmission(quizId, userId, answers);
      if (validationError) {
        res.status(400).json(validationError);
        return;
      }

      const result = this.submitQuizUseCase.execute(quizId, userId, answers);

      if (!result) {
        res.status(404).json({
          success: false,
          message: Messages.ERROR.QUIZ_NOT_FOUND,
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: Messages.SUCCESS.QUIZ_SUBMITTED,
        data: result,
      });
    } catch (error) {
      this.handleError(res, error);
    }
  }

  private validateSubmission(
    quizId: string | undefined,
    userId: string | undefined,
    answers: unknown
  ): object | null {
    if (!quizId) {
      return {
        success: false,
        message: Messages.ERROR.INVALID_QUIZ_ID,
      };
    }

    if (!userId) {
      return {
        success: false,
        message: Messages.ERROR.INVALID_USER_ID,
      };
    }

    if (!Array.isArray(answers)) {
      return {
        success: false,
        message: Messages.ERROR.INVALID_ANSWERS,
      };
    }

    return null;
  }
}

