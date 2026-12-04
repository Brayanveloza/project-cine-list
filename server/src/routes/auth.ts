import { Router } from 'express';
import { signin, signup } from '../controllers/auth';
import { authLimiter } from '../middlewares/rate-limiters';

const router = Router();

router.post('/signup', authLimiter, signup);
router.post('/signin', authLimiter, signin);

export default router;