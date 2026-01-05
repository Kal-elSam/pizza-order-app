import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Crear un favicon simple desde una imagen de pizza
// Como alternativa, podemos usar el SVG que creamos
const publicDir = path.join(__dirname, '../public');

// Copiar el SVG como favicon (los navegadores modernos lo soportan)
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="45" fill="#f97316" stroke="#ea580c" stroke-width="2"/>
  <circle cx="35" cy="40" r="4" fill="#fff"/>
  <circle cx="50" cy="35" r="3" fill="#fff"/>
  <circle cx="65" cy="40" r="4" fill="#fff"/>
  <circle cx="40" cy="55" r="3" fill="#fff"/>
  <circle cx="60" cy="60" r="4" fill="#fff"/>
  <circle cx="50" cy="65" r="3" fill="#fff"/>
  <path d="M 30 50 Q 50 30 70 50" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svgContent);
console.log('✓ Created favicon.svg');

// Nota: Para crear un favicon.ico real, necesitarías una herramienta como ImageMagick
// Por ahora, el navegador usará el SVG o puedes reemplazar manualmente el favicon.ico
console.log('Note: Replace favicon.ico manually or use an online converter to convert favicon.svg to favicon.ico');

