import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { resizeImage } from '../utils/imageProcessor';

const router = express.Router();

router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const filename = req.query.filename as string;
    const width = parseInt(req.query.width as string);
    const height = parseInt(req.query.height as string);

    // Validate query parameters
    if (!filename || isNaN(width) || isNaN(height)) {
      res.status(400).json({ error: 'Missing or invalid filename, width, or height' });
      return;
    }

    const thumbPath = path.join('thumb', `${filename}_${width}_${height}.jpg`);

    // Check if resized image already exists
    if (fs.existsSync(thumbPath)) {
      res.sendFile(path.resolve(thumbPath));
      return;
    }

    // Resize image
    const resultPath = await resizeImage(filename, width, height);
    if (resultPath) {
      res.sendFile(path.resolve(resultPath));
    } else {
      res.status(500).json({ error: 'Image processing failed' });
    }
  } catch (error) {
    console.error('Error processing image:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// New route to serve image gallery JSON and HTML
router.get('/gallery', async (req: Request, res: Response): Promise<void> => {
  try {
    const uploadsDir = path.join(process.cwd(), 'uploads');
    const thumbDir = path.join(process.cwd(), 'thumb');

    // Read uploaded images
    const images = fs.existsSync(uploadsDir) ? fs.readdirSync(uploadsDir) : [];
    // Read thumbnails
    const thumbs = fs.existsSync(thumbDir) ? fs.readdirSync(thumbDir) : [];

    // Prepare gallery data
    const gallery = images.map((image) => {
      const thumbName = thumbs.find((t) => t.startsWith(image.split('.')[0]));
      return {
        image: `/uploads/${image}`,
        thumbnail: thumbName ? `/thumb/${thumbName}` : `/uploads/${image}`
      };
    });

    // If Accept header prefers HTML, render simple gallery page
    if (req.accepts('html')) {
      let html = `<html><head><title>Image Gallery</title></head><body><h1>Image Gallery</h1><div style="display:flex; flex-wrap: wrap;">`;
      gallery.forEach(({ image, thumbnail }) => {
        html += `<div style="margin:10px;"><a href="${image}" target="_blank"><img src="${thumbnail}" alt="${image}" style="width:150px; height:auto;"/></a></div>`;
      });
      html += `</div></body></html>`;
      res.send(html);
    } else {
      // Otherwise send JSON
      res.json(gallery);
    }
  } catch (error) {
    console.error('Error loading gallery:', error);
    res.status(500).json({ error: 'Failed to load gallery' });
  }
});

export default router;
