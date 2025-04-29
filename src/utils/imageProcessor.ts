import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

export const resizeImage = async (filename: string, width: number, height: number): Promise<string | null> => {
  const inputPath = path.join('uploads', filename);
  const outputPath = path.join('thumb', `${filename}_${width}_${height}.jpg`);

  try {
    await sharp(inputPath)
      .resize(width, height)
      .toFile(outputPath);
    return outputPath;
  } catch (error) {
    console.error('Error resizing image:', error);
    return null;
  }
};
