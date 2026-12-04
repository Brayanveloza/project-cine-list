import { Router } from 'express';
import { auth } from '../middlewares/auth';
import authRouter from './auth';
import usersRouter from './users';
import entriesRouter from './entries';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

router.use(authRouter);
router.use('/users', auth, usersRouter);
router.use('/entries', auth, entriesRouter);

export default router;