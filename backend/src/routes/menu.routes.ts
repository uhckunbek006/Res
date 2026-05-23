import { Router, Request, Response } from 'express';
import { prisma } from '../prisma.js';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const menuItems = await prisma.menuItem.findMany();
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', async (req: Request, res: Response) => {
  try {
    // Basic implementation without role check for now
    const item = await prisma.menuItem.create({
      data: req.body
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
