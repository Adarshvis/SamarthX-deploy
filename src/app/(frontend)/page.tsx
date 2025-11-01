import { headers as getHeaders } from 'next/headers'
import Image from 'next/image'
import { getPayload } from 'payload'
import React from 'react'
import { fileURLToPath } from 'url'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HeroSection } from '@/components/HeroSection'
import { KeyStatsSection } from '@/components/KeyStatsSection'
import { SchoolAnalysisSection } from '@/components/SchoolAnalysisSection'
import { LearnMoreSection } from '@/components/LearnMoreSection'
import { EventsListingSection } from '@/components/EventsListingSection'
import { ContactFormSection } from '@/components/ContactFormSection'
import type { SiteSettingsUI } from '@/types/site-settings-ui'
import './styles.css'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const headers = await getHeaders()

  try {
    // Use the standard getPayload function
    const config = (await import('@payload-config')).default
    const payload = await getPayload({ config })

    // Fetch site settings with populated media references
    const siteSettings = await payload.findGlobal({
      slug: 'siteSettings',
      depth: 2, // Populate nested references
    })
    const siteSettingsUI = siteSettings as SiteSettingsUI

    // Fetch all published pages for navigation
    const allPages = await payload.find({
      collection: 'pages',
      where: {
        status: {
          equals: 'published',
        },
      },
      limit: 10,
    })

    // Fetch the home page specifically with all nested data
    const homePages = await payload.find({
      collection: 'pages',
      where: {
        slug: {
          equals: 'home',
        },
        status: {
          equals: 'published',
        },
      },
      limit: 1,
      depth: 3, // Deep populate for all nested references
    })

    const homePage = homePages.docs[0]
    console.log('Home page data:', homePage)
    console.log('Home page layout:', homePage?.layout)

    // Fetch events for display
    const events = await payload.find({
      collection: 'events',
      where: {
        status: {
          equals: 'published',
        },
      },
      limit: 6,
      sort: '-startDate',
      depth: 2,
    })

    // Serialize data to remove MongoDB ObjectIds before passing to Client Components
    const serializedSiteSettings = JSON.parse(JSON.stringify(siteSettingsUI))
    const serializedPages = JSON.parse(JSON.stringify(allPages.docs))
    const serializedHomePage = JSON.parse(JSON.stringify(homePage))

    return (
      <div className="home">
        <Header siteSettings={serializedSiteSettings} pages={serializedPages} />
        
        {/* Render layout blocks using proper components */}
        {serializedHomePage?.layout?.map((block: any, index: number) => {
          console.log('Rendering block:', block.blockType, block)
          switch (block.blockType) {
            case 'heroBlock':
              return <HeroSection key={index} block={block} />
              
            case 'keyStatsBlock':
              return <KeyStatsSection key={index} block={block} />
              
            case 'schoolAnalysisBlock':
              return <SchoolAnalysisSection key={index} block={block} />
              
            case 'learnMoreAboutUsBlock':
              return <LearnMoreSection key={index} block={block} />
              
            case 'eventsListingBlock':
              return <EventsListingSection key={index} block={block} />
              
            case 'contactFormBlock':
              return <ContactFormSection key={index} block={block} />
              
            default:
              console.log('Unknown block type:', block.blockType)
              return null
          }
        })}


        {/* Fallback content if no home page or blocks */}
        {(!serializedHomePage || !serializedHomePage.layout || serializedHomePage.layout.length === 0) && (
          <div className="content">
            <h1>Welcome to Goa State Higher Education Council</h1>
            <p>This page is being configured. Content will be available soon.</p>
          </div>
        )}

        <Footer block={serializedSiteSettings?.footer} />
      </div>
    )
  } catch (error) {
    console.error('Error loading homepage:', error)
    
    // Fallback UI in case of error
    return (
      <div className="home">
        <Header siteSettings={{ id: 'fallback-site-settings' }} pages={[]} />
        <main className="main-content">
          <div className="error-fallback">
            <h1>Welcome to Goa State Higher Education Council</h1>
            <p>We're currently setting up the content. Please check back soon.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }
}
