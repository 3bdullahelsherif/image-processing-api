import express, { Request, Response } from 'express';
import cors from 'cors';
import multer from 'multer';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Multer setup
const upload = multer({ dest: 'uploads/' });



// Simple upload form for testing
app.get('/', (req, res) => {
  res.send(`
    <html>
      <body>
        <h1>Upload Image</h1>
        <form action="/api/upload" method="post" enctype="multipart/form-data">
          <label>Select image: <input type="file" name="image" /></label><br/>
          <label>Width: <input type="number" name="width" value="300" /></label><br/>
          <label>Height: <input type="number" name="height" value="300" /></label><br/>
          <button type="submit">Upload</button>
        </form>
        <p><a href="/api/images/gallery">View Image Gallery</a></p>
      </body>
    </html>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
