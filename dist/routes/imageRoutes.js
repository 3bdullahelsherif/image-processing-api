"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const imageProcessor_1 = require("../utils/imageProcessor");
const router = express_1.default.Router();
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const filename = req.query.filename;
        const width = parseInt(req.query.width);
        const height = parseInt(req.query.height);
        // Validate query parameters
        if (!filename || isNaN(width) || isNaN(height)) {
            res.status(400).json({ error: 'Missing or invalid filename, width, or height' });
            return;
        }
        const thumbPath = path_1.default.join('thumb', `${filename}_${width}_${height}.jpg`);
        // Check if resized image already exists
        if (fs_1.default.existsSync(thumbPath)) {
            res.sendFile(path_1.default.resolve(thumbPath));
            return;
        }
        // Resize image
        const resultPath = yield (0, imageProcessor_1.resizeImage)(filename, width, height);
        if (resultPath) {
            res.sendFile(path_1.default.resolve(resultPath));
        }
        else {
            res.status(500).json({ error: 'Image processing failed' });
        }
    }
    catch (error) {
        console.error('Error processing image:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}));
// New route to serve image gallery JSON and HTML
router.get('/gallery', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const uploadsDir = path_1.default.join(process.cwd(), 'uploads');
        const thumbDir = path_1.default.join(process.cwd(), 'thumb');
        // Read uploaded images
        const images = fs_1.default.existsSync(uploadsDir) ? fs_1.default.readdirSync(uploadsDir) : [];
        // Read thumbnails
        const thumbs = fs_1.default.existsSync(thumbDir) ? fs_1.default.readdirSync(thumbDir) : [];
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
        }
        else {
            // Otherwise send JSON
            res.json(gallery);
        }
    }
    catch (error) {
        console.error('Error loading gallery:', error);
        res.status(500).json({ error: 'Failed to load gallery' });
    }
}));
exports.default = router;
