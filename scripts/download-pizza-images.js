import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// URLs de imágenes de pizzas de Pexels (gratuitas y de alta calidad)
const pizzaImages = {
  'margherita.jpg': 'https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  'pepperoni.jpg': 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  'quattro-formaggi.jpg': 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  'diavola.jpg': 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  'vegetariana.jpg': 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  'prosciutto-funghi.jpg': 'https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  'capricciosa.jpg': 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  'marinara.jpg': 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  'custom.jpg': 'https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
};

const pizzasDir = path.join(__dirname, '../public/pizzas');

// Crear directorio si no existe
if (!fs.existsSync(pizzasDir)) {
  fs.mkdirSync(pizzasDir, { recursive: true });
}

function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(pizzasDir, filename);
    const file = fs.createWriteStream(filePath);

    https.get(url, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✓ Downloaded: ${filename}`);
          resolve();
        });
      } else if (response.statusCode === 301 || response.statusCode === 302) {
        // Seguir redirecciones
        file.close();
        fs.unlinkSync(filePath);
        downloadImage(response.headers.location, filename)
          .then(resolve)
          .catch(reject);
      } else {
        file.close();
        fs.unlinkSync(filePath);
        reject(new Error(`Failed to download ${filename}: ${response.statusCode}`));
      }
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      reject(err);
    });
  });
}

async function downloadAllImages() {
  console.log('Downloading pizza images...\n');
  
  for (const [filename, url] of Object.entries(pizzaImages)) {
    try {
      await downloadImage(url, filename);
    } catch (error) {
      console.error(`✗ Error downloading ${filename}:`, error.message);
    }
  }
  
  console.log('\n✓ All images downloaded!');
}

downloadAllImages().catch(console.error);

