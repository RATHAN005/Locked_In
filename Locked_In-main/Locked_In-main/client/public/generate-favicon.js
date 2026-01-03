// Script to generate favicon.png from SVG
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const svgPath = path.join(__dirname, 'favicon.svg');
const pngPath = path.join(__dirname, 'favicon.png');

async function generateFavicon() {
  try {
    const svgBuffer = fs.readFileSync(svgPath);
    
    // Generate 32x32 PNG favicon
    await sharp(svgBuffer)
      .resize(32, 32)
      .png()
      .toFile(pngPath);
    
    console.log('✅ favicon.png generated successfully!');
    
    // Also generate 192x192 for better quality
    const png192Path = path.join(__dirname, 'favicon-192.png');
    await sharp(svgBuffer)
      .resize(192, 192)
      .png()
      .toFile(png192Path);
    
    console.log('✅ favicon-192.png generated successfully!');
  } catch (error) {
    console.error('Error generating favicon:', error);
    process.exit(1);
  }
}

generateFavicon();
