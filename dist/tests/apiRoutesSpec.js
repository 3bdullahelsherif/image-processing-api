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
const supertest_1 = __importDefault(require("supertest"));
const index_1 = __importDefault(require("../index")); // Assuming app is exported from index.ts
const path_1 = __importDefault(require("path"));
describe('API Routes', () => {
    it('should upload an image successfully', () => __awaiter(void 0, void 0, void 0, function* () {
        const res = yield (0, supertest_1.default)(index_1.default)
            .post('/api/upload')
            .attach('image', path_1.default.join(__dirname, 'testImage.jpg'));
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('message', 'Image uploaded successfully');
        expect(res.body).toHaveProperty('file');
    }));
    it('should return resized image', () => __awaiter(void 0, void 0, void 0, function* () {
        const res = yield (0, supertest_1.default)(index_1.default)
            .get('/api/images')
            .query({ filename: 'testImage.jpg', width: 100, height: 100 });
        expect(res.statusCode).toBe(200);
        expect(res.headers['content-type']).toMatch(/image/);
    }));
    it('should return image gallery JSON', () => __awaiter(void 0, void 0, void 0, function* () {
        const res = yield (0, supertest_1.default)(index_1.default)
            .get('/api/images/gallery')
            .set('Accept', 'application/json');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    }));
    it('should return image gallery HTML', () => __awaiter(void 0, void 0, void 0, function* () {
        const res = yield (0, supertest_1.default)(index_1.default)
            .get('/api/images/gallery')
            .set('Accept', 'text/html');
        expect(res.statusCode).toBe(200);
        expect(res.headers['content-type']).toMatch(/html/);
        expect(res.text).toContain('<html>');
    }));
});
