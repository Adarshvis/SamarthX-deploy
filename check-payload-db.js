import { getPayload } from 'payload'

async function checkPayloadDB() {
  try {
    const config = (await import('./src/payload.config.ts')).default
    const payload = await getPayload({ config })
    
    console.log('Payload initialized successfully\n')
    
    // Try to find all events
    const allEvents = await payload.find({
      collection: 'events',
      limit: 100,
      overrideAccess: true,
    })
    
    console.log(`Found ${allEvents.docs.length} events via Payload:\n`)
    
    allEvents.docs.forEach((event, index) => {
      console.log(`Event ${index + 1}:`)
      console.log(`  id: ${event.id}`)
      console.log(`  title: ${event.title}`)
      console.log(`  slug: ${event.slug}`)
      console.log(`  status: ${event.status}`)
      console.log('')
    })
    
    // Try to find by the specific ID
    console.log('\nTrying to find event by ID: 68e01024207e5943ee62b878')
    try {
      const specificEvent = await payload.find({
        collection: 'events',
        where: {
          _id: {
            equals: '68e01024207e5943ee62b878',
          },
        },
        limit: 1,
        overrideAccess: true,
      })
      console.log(`Result: ${specificEvent.docs.length} docs found`)
      if (specificEvent.docs.length > 0) {
        console.log('Event found:', specificEvent.docs[0].title)
      }
    } catch (e) {
      console.error('Error finding specific event:', e.message)
    }
    
    process.exit(0)
  } catch (error) {
    console.error('Error:', error)
    process.exit(1)
  }
}

checkPayloadDB()
