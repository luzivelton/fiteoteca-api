import { prisma } from '../lib/prisma';

export const bookController = {
  getAll: async (_req: any, res: any) => {
    const books = await prisma.book.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(books);
  },

  create: async (req: any, res: any) => {
    const { title, author, description, imageUrl, publishedDate } = req.body;
    const book = await prisma.book.create({
      data: { title, author, description, imageUrl, publishedDate },
    });
    res.status(201).json(book);
  },

  getById: async (req: any, res: any) => {
    const book = await prisma.book.findUnique({
      where: { id: req.params.id },
    });
    if (!book) return res.status(404).json({ error: 'Livro não encontrado' });
    res.json(book);
  },

  update: async (req: any, res: any) => {
    const { title, author, description, imageUrl, publishedDate } = req.body;
    const book = await prisma.book.update({
      where: { id: req.params.id },
      data: { title, author, description, imageUrl, publishedDate },
    });
    res.json(book);
  },

  delete: async (req: any, res: any) => {
    await prisma.book.delete({ where: { id: req.params.id } });
    res.status(204).send();
  },
};