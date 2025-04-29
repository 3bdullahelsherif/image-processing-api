"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const router = express_1.default.Router();
// إعداد التخزين للصور
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});
// فلتر لقبول ملفات JPG فقط
const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/jpg') {
        cb(null, true);
    }
    else {
        cb(new Error('Only JPG images allowed'));
    }
};
// إعداد الـ upload
const upload = (0, multer_1.default)({ storage, fileFilter });
// الراوت الخاص برفع الصور
router.post('/', (req, res, next) => {
    upload.single('image')(req, res, (err) => {
        if (err instanceof multer_1.default.MulterError) {
            return next(new Error(`Multer error: ${err.message}`));
        }
        else if (err) {
            return next(err);
        }
        if (!req.file) {
            return next(new Error('No image file uploaded'));
        }
        res.status(200).json({ message: 'Image uploaded successfully', file: req.file.filename });
    });
});
exports.default = router;
