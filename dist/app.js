"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const multer_1 = __importDefault(require("multer"));
const app = (0, express_1.default)();
const PORT = 3000;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.static('public'));
// Multer setup
const upload = (0, multer_1.default)({ dest: 'uploads/' });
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
