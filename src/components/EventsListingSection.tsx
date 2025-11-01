import React from 'react'
import Image from 'next/image'
import { getImageSrc } from '@/utils/mediaUtils'

interface EventsListingSectionProps {
  block: {
    sectionTitle?: string
    featuredEvent?: any
    upcomingEvents?: Array<{
      event?: any
    }>
  }
}

export const EventsListingSection: React.FC<EventsListingSectionProps> = ({ block }) => {
  const extractTextFromContent = (content: any): string => {
    if (!content?.root?.children) return ''
    
    let text = ''
    const traverse = (node: any) => {
      if (node.type === 'text') {
        text += node.text
      } else if (node.children) {
        node.children.forEach(traverse)
      }
    }
    
    content.root.children.forEach(traverse)
    return text
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <section className="events-section">
      <h2 className="events-title">{block.sectionTitle || 'Events'}</h2>
      
      <div className="events-wrapper">
        <div className="events-container">
          <div className="event-split">
            
            {/* Featured Event */}
            {block.featuredEvent && (
              <div className="featured-event">
                <div className="featured-event-image">
                  {block.featuredEvent.featuredImage && (
                    <Image
                      src={getImageSrc(block.featuredEvent.featuredImage)}
                      alt={block.featuredEvent.title}
                      width={600}
                      height={400}
                      style={{ width: '100%', height: 'auto' }}
                    />
                  )}
                </div>
                <div className="featured-event-content">
                  <h3 className="featured-event-title">{block.featuredEvent.title}</h3>
                  <div className="featured-event-date">
                    {formatDate(block.featuredEvent.startDate)}
                    {block.featuredEvent.endDate && block.featuredEvent.endDate !== block.featuredEvent.startDate && (
                      <> - {formatDate(block.featuredEvent.endDate)}</>
                    )}
                  </div>
                  <p className="featured-event-description">
                    {extractTextFromContent(block.featuredEvent.description)}
                  </p>
                </div>
              </div>
            )}

            {/* Upcoming Events */}
            {block.upcomingEvents && block.upcomingEvents.length > 0 && (
              <div className="upcoming-list">
                {block.upcomingEvents.map((eventItem, index) => {
                  const event = eventItem.event
                  if (!event) return null
                  
                  return (
                    <div key={index} className="upcoming-event-item">
                      <div className="upcoming-event-image">
                        {event.thumbnailImage ? (
                          <Image
                            src={getImageSrc(event.thumbnailImage)}
                            alt={event.title}
                            width={120}
                            height={80}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <div className="upcoming-event-placeholder">
                            No Image
                          </div>
                        )}
                      </div>
                      <div className="upcoming-event-content">
                        <h4 className="upcoming-event-title">{event.title}</h4>
                        <p className="upcoming-event-description">
                          {extractTextFromContent(event.description)}
                        </p>
                        <div className="upcoming-event-date">
                          {formatDate(event.startDate)}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
