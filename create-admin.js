import { getPayload } from 'payload'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

async function createAdmin() {
  // Import config dynamically
  const config = (await import('./src/payload.config.ts')).default
  const payload = await getPayload({ config })

  try {
    // Create admin user
    const user = await payload.create({
      collection: 'users',
      data: {
        email: 'admin@samx.com',
        password: 'admin123',
        firstName: 'Admin',
        role: 'admin',
      },
    })

    console.log('✅ Admin user created successfully!')
    console.log('Email:', user.email)
    console.log('Password: admin123')
    console.log('\nYou can now login at: http://localhost:3000/admin')
    
  } catch (error) {
    if (error.message.includes('duplicate')) {
      console.log('❌ User already exists. Try resetting password instead.')
    } else {
      console.error('Error:', error.message)
    }
  }

  process.exit(0)
}

createAdmin()
