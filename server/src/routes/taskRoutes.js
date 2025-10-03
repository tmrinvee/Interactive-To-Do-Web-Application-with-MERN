import { Router } from 'express';
import { body, param } from 'express-validator';
import { createTask, deleteTask, getTasks, updateTask } from '../controllers/taskController.js';

const router = Router();

const taskValidators = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('description').optional({ checkFalsy: true, nullable: true }).isLength({ max: 500 }),
  body('category').optional({ checkFalsy: true, nullable: true }).isLength({ max: 40 }),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('dueDate').optional({ checkFalsy: true, nullable: true }).isISO8601()
];

router.get('/', getTasks);
router.post('/', taskValidators, createTask);
router.put(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task id'), ...taskValidators],
  updateTask
);
router.delete('/:id', [param('id').isMongoId().withMessage('Invalid task id')], deleteTask);

export default router;
