import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.DATABASE_URI || 'mongodb://127.0.0.1:27017';
const dbName = 'samx';

async function checkEvents() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB\n');
    
    const db = client.db(dbName);
    const eventsCollection = db.collection('events');
    
    const events = await eventsCollection.find({}).toArray();
    
    console.log(`Found ${events.length} events in database:\n`);
    
    events.forEach((event, index) => {
      console.log(`Event ${index + 1}:`);
      console.log(`  _id: ${event._id}`);
      console.log(`  title: ${event.title}`);
      console.log(`  slug: ${event.slug}`);
      console.log(`  status: ${event.status}`);
      console.log('');
    });
    
    // Also check the pages collection to see what event IDs are referenced
    const pagesCollection = db.collection('pages');
    const homePage = await pagesCollection.findOne({ slug: 'home' });
    
    if (homePage) {
      console.log('\nHome page event references:');
      const eventsBlock = homePage.layout?.find(b => b.blockType === 'eventsListingBlock');
      if (eventsBlock) {
        console.log(`  Featured Event ID: ${eventsBlock.featuredEvent}`);
        console.log(`  Upcoming Events: ${eventsBlock.upcomingEvents?.map(e => e.event).join(', ')}`);
      }
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

checkEvents();
