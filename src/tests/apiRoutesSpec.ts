import request from 'supertest';
import app from '../index'; // Assuming app is exported from index.ts
import path from 'path';

describe('API Routes', () => {
  it('should upload an image successfully', async () => {
    const res = await request(app)
      .post('/api/upload')
      .attach('image', path.join(__dirname, 'testImage.jpg'));
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message', 'Image uploaded successfully');
    expect(res.body).toHaveProperty('file');
  });

  it('should return resized image', async () => {
    const res = await request(app)
      .get('/api/images')
      .query({ filename: 'testImage.jpg', width: 100, height: 100 });
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toMatch(/image/);
  });

  it('should return image gallery JSON', async () => {
    const res = await request(app)
      .get('/api/images/gallery')
      .set('Accept', 'application/json');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should return image gallery HTML', async () => {
    const res = await request(app)
      .get('/api/images/gallery')
      .set('Accept', 'text/html');
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toMatch(/html/);
    expect(res.text).toContain('<html>');
  });
});
