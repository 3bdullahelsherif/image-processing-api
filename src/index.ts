import express, { Request, Response, NextFunction } from 'express';
import imageRoutes from './routes/imageRoutes';
import uploadRoutes from './routes/uploadRoutes';
import fs from 'fs';
import path from 'path';

const app = express();

export default app;
const PORT = process.env.PORT || 3000;

// Ensure required directories exist
const uploadsDir = path.join(process.cwd(), 'uploads');
const thumbDir = path.join(process.cwd(), 'thumb');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
  console.log(`Created directory: ${uploadsDir}`);
}

if (!fs.existsSync(thumbDir)) {
  fs.mkdirSync(thumbDir);
  console.log(`Created directory: ${thumbDir}`);
}

// Middleware for parsing JSON
app.use(express.json());

// Middleware for logging requests
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Serve static files from the "public", "uploads", and "thumb" directories
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
app.use('/thumb', express.static(path.join(process.cwd(), 'thumb')));

// Use API routes
app.use('/api/images', imageRoutes);
app.use('/api/upload', uploadRoutes);

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  const statusCode = err.message === 'Only JPG images allowed' ? 400 : 500;
  res.status(statusCode).json({
    error: {
      message: err.message,
      status: statusCode
    }
  });
});

// 404 handler for unmatched routes
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: {
      message: 'Not Found',
      status: 404
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at: http://localhost:${PORT}`);
});
