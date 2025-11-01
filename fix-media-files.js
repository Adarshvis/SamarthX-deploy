import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uri = process.env.DATABASE_URI || 'mongodb://127.0.0.1:27017';
const dbName = 'samx';
const mediaDir = path.join(__dirname, 'media');

async function fixMediaFiles() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    const mediaCollection = db.collection('media');
    
    // Get all media documents
    const mediaDocuments = await mediaCollection.find({}).toArray();
    
    console.log(`Found ${mediaDocuments.length} media documents\n`);
    
    let fixed = 0;
    let notFound = 0;
    
    for (const doc of mediaDocuments) {
      const id = doc._id.toString();
      const filename = doc.filename;
      
      if (!filename) {
        console.log(`⊘ Skipping ${id} - no filename in database`);
        continue;
      }
      
      // Check if file exists with original filename
      const originalPath = path.join(mediaDir, filename);
      const targetPath = path.join(mediaDir, id);
      
      if (fs.existsSync(originalPath)) {
        // Copy file with ID as name
        fs.copyFileSync(originalPath, targetPath);
        console.log(`✓ Copied ${filename} → ${id}`);
        fixed++;
      } else if (fs.existsSync(targetPath)) {
        console.log(`✓ Already exists: ${id}`);
        fixed++;
      } else {
        console.log(`✗ Not found: ${filename} (ID: ${id})`);
        notFound++;
      }
    }
    
    console.log(`\n✅ Fixed ${fixed} files`);
    if (notFound > 0) {
      console.log(`⚠️  ${notFound} files not found`);
    }
    console.log('\nYou can now restart the server: npm run dev');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

fixMediaFiles();
