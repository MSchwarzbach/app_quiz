import { Router } from 'express';
import { UserController } from '@/controllers/User';
import { CreateUserUseCase, GetUserProgressUseCase } from '@/useCases/User';

const router = Router();

// Create use cases
const createUserUseCase = new CreateUserUseCase();
const getUserProgressUseCase = new GetUserProgressUseCase();

// Create controller
const userController = new UserController(createUserUseCase, getUserProgressUseCase);

// Define routes
router.post('/users', (req, res) => userController.createUser(req, res));
router.get('/users/:userId/progress', (req, res) => userController.getUserProgress(req, res));

export default router;

