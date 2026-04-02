import { Router, Request, Response } from 'express';
import pool from '../db';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// GET /api/todos
router.get('/', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      'SELECT * FROM todos WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user!.id]
    );
    res.status(200).json({ todos: result.rows });
  } catch {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

// POST /api/todos
router.post('/', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  const { title, content } = req.body as { title: string; content: string };

  if (!title) {
    res.status(400).json({ error: 'Title is required' });
    return;
  }

  try {
    const result = await pool.query(
      'INSERT INTO todos (title, content, user_id) VALUES ($1, $2, $3) RETURNING *',
      [title, content ?? '', req.user!.id]
    );
    res.status(201).json({ todo: result.rows[0] });
  } catch {
    res.status(500).json({ error: 'Failed to add todo' });
  }
});

// DELETE /api/todos/:id
router.delete('/:id', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  const todoId = Number(req.params.id);

  try {
    const result = await pool.query(
      'DELETE FROM todos WHERE id = $1 AND user_id = $2 RETURNING *',
      [todoId, req.user!.id]
    );

    if (result.rowCount === 0) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }

    res.status(200).json({ message: 'Todo deleted' });
  } catch {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

export default router;
