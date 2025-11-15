import { Router } from 'express';
import quizRoutes from './quizRoutes';
import userRoutes from './userRoutes';

const router = Router();

router.use('/api', quizRoutes);
router.use('/api', userRoutes);

export default router;

