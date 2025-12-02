import { Router } from 'express';
import { bookController } from '../controllers/book.controller';

const router = Router();

router.get('/', bookController.getAll);
router.post('/', bookController.create);
router.get('/:id', bookController.getById);
router.patch('/:id', bookController.update);
router.delete('/:id', bookController.delete);

export default router;