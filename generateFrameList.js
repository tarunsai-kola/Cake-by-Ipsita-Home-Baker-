import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const directoryPath = path.join(__dirname, 'public', 'ezgif-split');
const outputPath = path.join(__dirname, 'src', 'config', 'frameList.json');

try {
  const files = fs.readdirSync(directoryPath);
  const webpFiles = files.filter(f => f.endsWith('.webp')).sort();
  fs.writeFileSync(outputPath, JSON.stringify(webpFiles, null, 2));
  console.log(`Successfully wrote ${webpFiles.length} frames to ${outputPath}`);
} catch (error) {
  console.error("Error reading directory or writing file", error);
}
