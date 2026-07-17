import express, { Request, Response } from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'Entity-Relational API is running' });
});

// User endpoints
app.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      include: {
        posts: true,
        profile: true,
        comments: true
      }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

app.post('/users', async (req: Request, res: Response) => {
  try {
    const { email, name } = req.body;
    const user = await prisma.user.create({
      data: { email, name }
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Post endpoints
app.get('/posts', async (req: Request, res: Response) => {
  try {
    const posts = await prisma.post.findMany({
      include: {
        author: true,
        comments: true,
        tags: {
          include: {
            tag: true
          }
        }
      }
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

app.post('/posts', async (req: Request, res: Response) => {
  try {
    const { title, content, authorId, published } = req.body;
    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId,
        published: published || false
      }
    });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create post' });
  }
});

// Tag endpoints
app.get('/tags', async (req: Request, res: Response) => {
  try {
    const tags = await prisma.tag.findMany({
      include: {
        posts: {
          include: {
            post: true
          }
        }
      }
    });
    res.json(tags);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tags' });
  }
});

app.post('/tags', async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const tag = await prisma.tag.create({
      data: { name }
    });
    res.json(tag);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create tag' });
  }
});

// Post-Tag relationship endpoint
app.post('/posts/:postId/tags/:tagId', async (req: Request, res: Response) => {
  try {
    const { postId, tagId } = req.params;
    const postTag = await prisma.postTag.create({
      data: {
        postId: parseInt(postId),
        tagId: parseInt(tagId)
      }
    });
    res.json(postTag);
  } catch (error) {
    res.status(500).json({ error: 'Failed to link post to tag' });
  }
});

// Profile endpoint
app.post('/profiles', async (req: Request, res: Response) => {
  try {
    const { userId, bio, avatar } = req.body;
    const profile = await prisma.profile.create({
      data: {
        userId,
        bio,
        avatar
      }
    });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create profile' });
  }
});

// Comment endpoint
app.post('/comments', async (req: Request, res: Response) => {
  try {
    const { content, postId, authorId } = req.body;
    const comment = await prisma.comment.create({
      data: {
        content,
        postId,
        authorId
      }
    });
    res.json(comment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create comment' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
