import { Router } from 'express';
import { getCurrentUser, updateCurrentUser } from '../controllers/users';

const router = Router();

router.get('/me', getCurrentUser);
router.patch('/me', updateCurrentUser);

export default router;