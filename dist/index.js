"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const imageRoutes_1 = __importDefault(require("./routes/imageRoutes"));
const uploadRoutes_1 = __importDefault(require("./routes/uploadRoutes"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
exports.default = app;
const PORT = process.env.PORT || 3000;
// Ensure required directories exist
const uploadsDir = path_1.default.join(process.cwd(), 'uploads');
const thumbDir = path_1.default.join(process.cwd(), 'thumb');
if (!fs_1.default.existsSync(uploadsDir)) {
    fs_1.default.mkdirSync(uploadsDir);
    console.log(`Created directory: ${uploadsDir}`);
}
if (!fs_1.default.existsSync(thumbDir)) {
    fs_1.default.mkdirSync(thumbDir);
    console.log(`Created directory: ${thumbDir}`);
}
// Middleware for parsing JSON
app.use(express_1.default.json());
// Middleware for logging requests
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
// Serve static files from the "public", "uploads", and "thumb" directories
app.use(express_1.default.static(path_1.default.join(__dirname, '..', 'public')));
app.use('/uploads', express_1.default.static(path_1.default.join(process.cwd(), 'uploads')));
app.use('/thumb', express_1.default.static(path_1.default.join(process.cwd(), 'thumb')));
// Use API routes
app.use('/api/images', imageRoutes_1.default);
app.use('/api/upload', uploadRoutes_1.default);
// Error handling middleware
app.use((err, req, res, next) => {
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
app.use((req, res) => {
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
