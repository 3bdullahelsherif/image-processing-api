import { resizeImage } from '../utils/imageProcessor';
import fs from 'fs';

describe('Image Processing', () => {
  it('resizes an image and saves it', async () => {
    const output = await resizeImage('sample.jpg', 100, 100);
    expect(output && fs.existsSync(output)).toBe(true);
  });
});
