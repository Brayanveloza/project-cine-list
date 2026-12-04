import { Router } from 'express';
import { createEntry, deleteEntry, getEntries, updateEntry } from '../controllers/entries';

const router = Router();

router.get('/', getEntries);
router.post('/', createEntry);
router.patch('/:id', updateEntry);
router.delete('/:id', deleteEntry);

export default router;