import express from 'express';
import { authMiddleware } from '../middlewares/auth.js';
import { createTask, getTasks } from '../controllers/taskController.js';
import { cache } from '../middlewares/cache.js';

const router = express.Router();
router.use(authMiddleware);

router.get('/', cache, getTasks);
router.post('/', createTask);

export default router;