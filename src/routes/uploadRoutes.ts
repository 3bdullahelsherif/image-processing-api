import express, { Request, Response, NextFunction } from 'express';
import multer, { FileFilterCallback } from 'multer';
import path from 'path';

const router = express.Router();

// إعداد التخزين للصور
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  }
});

// فلتر لقبول ملفات JPG فقط
const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
  if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/jpg') {
    cb(null, true);
  } else {
    cb(new Error('Only JPG images allowed'));
  }
};

// إعداد الـ upload
const upload = multer({ storage, fileFilter });

// الراوت الخاص برفع الصور
router.post('/', (req: Request, res: Response, next: NextFunction) => {
  upload.single('image')(req, res, (err: any) => {
    if (err instanceof multer.MulterError) {
      return next(new Error(`Multer error: ${err.message}`));
    } else if (err) {
      return next(err);
    }

    if (!req.file) {
      return next(new Error('No image file uploaded'));
    }

    res.status(200).json({ message: 'Image uploaded successfully', file: req.file.filename });
  });
});

export default router;
