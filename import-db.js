import { MongoClient, ObjectId } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uri = process.env.DATABASE_URI || 'mongodb://127.0.0.1:27017';
const dbName = 'samx';
const importDir = path.join(__dirname, 'mongodb-exports');

async function importDatabase() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    
    // Get all JSON files
    const files = fs.readdirSync(importDir).filter(file => file.endsWith('.json'));
    
    console.log(`Found ${files.length} collections to import\n`);
    
    for (const file of files) {
      const collectionName = file.replace('.json', '');
      const filePath = path.join(importDir, file);
      
      // Read JSON file
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const documents = JSON.parse(fileContent);
      
      if (documents.length === 0) {
        console.log(`⊘ Skipping ${collectionName} (empty)`);
        continue;
      }
      
      console.log(`Importing ${collectionName}...`);
      
      const collection = db.collection(collectionName);
      
      // Clear existing data
      await collection.deleteMany({});
      
      // Convert string IDs to ObjectId for MongoDB
      const processedDocuments = documents.map(doc => {
        const processed = { ...doc };
        
        // Convert _id to ObjectId if it's a valid 24-character hex string
        if (processed._id && typeof processed._id === 'string' && /^[0-9a-fA-F]{24}$/.test(processed._id)) {
          processed._id = new ObjectId(processed._id);
        }
        
        // Convert any other ID fields that might be references
        for (const key in processed) {
          if (typeof processed[key] === 'string' && /^[0-9a-fA-F]{24}$/.test(processed[key])) {
            // This might be an ID reference, convert it too
            processed[key] = new ObjectId(processed[key]);
          } else if (Array.isArray(processed[key])) {
            // Handle arrays that might contain ID references
            processed[key] = processed[key].map(item => {
              if (typeof item === 'object' && item !== null) {
                const processedItem = { ...item };
                for (const itemKey in processedItem) {
                  if (typeof processedItem[itemKey] === 'string' && /^[0-9a-fA-F]{24}$/.test(processedItem[itemKey])) {
                    processedItem[itemKey] = new ObjectId(processedItem[itemKey]);
                  }
                }
                return processedItem;
              }
              return item;
            });
          }
        }
        
        return processed;
      });
      
      // Insert documents in batches to avoid connection issues
      const batchSize = 10;
      for (let i = 0; i < processedDocuments.length; i += batchSize) {
        const batch = processedDocuments.slice(i, i + batchSize);
        await collection.insertMany(batch);
      }
      
      console.log(`✓ Imported ${documents.length} documents to ${collectionName}`);
    }
    
    console.log('\n✅ Import complete! All data has been restored.');
    console.log('You can now run: npm run dev');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

importDatabase();
