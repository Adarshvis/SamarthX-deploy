import { headers as getHeaders } from 'next/headers'
import { getPayload } from 'payload'
import { notFound } from 'next/navigation'
import React from 'react'

// NOTE: Use dynamic import to avoid init errors during Next dev/SSR
// We'll import the Payload config at runtime where needed
import { Header } from '@/components/Header'
import type { SiteSettingsUI } from '@/types/site-settings-ui'
import '../styles.css'

export const runtime = 'nodejs'

interface PageProps {
       params: Promise<{
              slug: string
       }>
}

export default async function DynamicPage({ params }: PageProps) {
       const headers = await getHeaders()

       // Use the standard getPayload function
       const config = (await import('@payload-config')).default
       const payload = await getPayload({ config })
       const { user } = await payload.auth({ headers })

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

       // Fetch the specific page
       // `params` may be a Promise-like object in some Next.js runtimes;
       // await it before accessing properties to avoid the runtime error
       // "Route \"/[slug]\" used `params.slug`. `params` should be awaited..."
       const resolvedParams = await params

       const pages = await payload.find({
              collection: 'pages',
              where: {
                     slug: {
                            equals: resolvedParams.slug,
                     },
                     status: {
                            equals: 'published',
                     },
              },
              limit: 1,
       })

       const page = pages.docs[0]

       if (!page) {
              notFound()
       }

       // Serialize data to remove MongoDB ObjectIds before passing to Client Components
       const serializedSiteSettings = JSON.parse(JSON.stringify(siteSettingsUI))
       const serializedPages = JSON.parse(JSON.stringify(allPages.docs))
       const serializedPage = JSON.parse(JSON.stringify(page))

       return (
              <div className="page">
                     {/* Header */}
                     <Header siteSettings={serializedSiteSettings} pages={serializedPages} />

                     {/* Main Content */}
                     <main className="main-content">
                            <div className="page-header">
                                   <h1 className="page-title">{serializedPage.title}</h1>
                            </div>

                            {/* Page Layout Blocks */}
                            {serializedPage.layout?.map((block: any, index: number) => (
                                   <div key={index} className={`block block-${block.blockType}`}>
                                          {/* Render different block types here */}
                                          {block.blockType === 'heroBlock' && (
                                                 <section className="hero">
                                                        {block.backgroundImage && (
                                                               <div className="hero-background">
                                                                      <img
                                                                             src={block.backgroundImage.url || ''}
                                                                             alt={block.backgroundImage.alt || 'Hero Background'}
                                                                             style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                                      />
                                                               </div>
                                                        )}
                                                        <div className="hero-content">
                                                               <h1 className="hero-headline">{block.headline}</h1>
                                                               <p className="hero-subheadline">{block.subheadline}</p>
                                                               {block.ctaButtons?.map((button: any, buttonIndex: number) => (
                                                                      <a
                                                                             key={buttonIndex}
                                                                             href={button.url}
                                                                             className={`hero-cta ${button.style}`}
                                                                      >
                                                                             {button.text}
                                                                      </a>
                                                               ))}
                                                        </div>
                                                 </section>
                                          )}

                                          {block.blockType === 'keyStatsBlock' && (
                                                 <section className="key-stats">
                                                        <div className="stats-container">
                                                               {block.stats?.map((stat: any, statIndex: number) => (
                                                                      <div key={statIndex} className="stat-item">
                                                                             {stat.icon && (
                                                                                    <img
                                                                                           src={stat.icon.url || ''}
                                                                                           alt={stat.icon.alt || 'Stat Icon'}
                                                                                           className="stat-icon"
                                                                                    />
                                                                             )}
                                                                             <div className="stat-value">{stat.value}</div>
                                                                             <div className="stat-label">{stat.label}</div>
                                                                      </div>
                                                               ))}
                                                        </div>
                                                 </section>
                                          )}

                                          {/* Add more block types as needed */}
                                   </div>
                            ))}

                            {/* Fallback content if no blocks */}
                            {(!serializedPage.layout || serializedPage.layout.length === 0) && (
                                   <div className="content">
                                          <p>This page is under construction. Content will be added soon.</p>
                                   </div>
                            )}
                     </main>

                     {/* Footer */}
                     <footer className="footer">
                            <div className="footer-content">
                                   <div className="footer-links">
                                          {serializedSiteSettings?.footer?.usefulLinks?.links?.map((link: any, index: number) => (
                                                 <a key={index} href={link.url} className="footer-link">
                                                        {link.label}
                                                 </a>
                                          ))}
                                   </div>

                                   <div className="social-links">
                                          {serializedSiteSettings?.footer?.socialMedia?.platforms?.map((social: any, index: number) => (
                                                 <a
                                                        key={index}
                                                        href={social.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="social-link"
                                                        aria-label={social.platform}
                                                 >
                                                        {/* If the CMS provides logos for social platforms, render them; otherwise show the platform name */}
                                                        {social.icon?.url ? (
                                                               <img src={social.icon.url} alt={social.platform} width={24} height={24} />
                                                        ) : (
                                                               <span className="social-label">{social.platform}</span>
                                                        )}
                                                 </a>
                                          ))}
                                   </div>

                                   <p className="copyright">{serializedSiteSettings?.footer?.footerBottom?.copyright}</p>
                            </div>
                     </footer>
              </div>
       )
}

// Generate static params for all published pages
export async function generateStaticParams() {
       try {
              // Import payload config and use standard getPayload
              const config = (await import('@payload-config')).default
              const payload = await getPayload({ config })

              const pages = await payload.find({
                     collection: 'pages',
                     where: {
                            status: {
                                   equals: 'published',
                            },
                     },
                     limit: 100,
              })

              return pages.docs.map((page) => ({
                     slug: page.slug,
              }))
       } catch (error) {
              console.error('Error generating static params:', error)
              return []
       }
}
