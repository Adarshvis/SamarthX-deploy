import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uri = 'mongodb://127.0.0.1:27017';
const dbName = 'samx';
const outputDir = path.join(__dirname, 'mongodb-exports');

async function exportDatabase() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    const collections = await db.listCollections().toArray();
    
    // Create output directory
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    console.log(`Found ${collections.length} collections`);
    
    for (const collectionInfo of collections) {
      const collectionName = collectionInfo.name;
      console.log(`Exporting ${collectionName}...`);
      
      const collection = db.collection(collectionName);
      const documents = await collection.find({}).toArray();
      
      const outputFile = path.join(outputDir, `${collectionName}.json`);
      fs.writeFileSync(outputFile, JSON.stringify(documents, null, 2));
      
      console.log(`✓ Exported ${documents.length} documents to ${collectionName}.json`);
    }
    
    console.log('\n✅ Export complete! Files saved to:', outputDir);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

exportDatabase();
