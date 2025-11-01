'use client'

import React, { useState } from 'react'
import Image from 'next/image'

interface LearnMoreSectionProps {
  block: {
    sectionTitle?: string
    tabs?: Array<{
      tabTitle: string
      image?: any
      headline: string
      content?: any
    }>
  }
}

export const LearnMoreSection: React.FC<LearnMoreSectionProps> = ({ block }) => {
  const [activeTab, setActiveTab] = useState(0)

  const getImageSrc = (image: any) => {
    if (typeof image === 'string') {
      return `/media/${image}`
    }
    return image?.url || `/media/${image?.filename}` || ''
  }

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

  return (
    <section className="learn-about-us-section">
      <h2 className="learn-about-us-title">{block.sectionTitle}</h2>
      
      {block.tabs && (
        <>
          <div className="learn-about-us-tabs">
            {block.tabs.map((tab, index) => (
              <button
                key={index}
                className={`learn-about-us-tab ${index === activeTab ? 'active' : ''}`}
                onClick={() => setActiveTab(index)}
              >
                {tab.tabTitle}
              </button>
            ))}
          </div>
          
          <div className="learn-about-us-content">
            {block.tabs.map((tab, index) => (
              <div
                key={index}
                className={`learn-about-us-tab-content ${index === activeTab ? 'active' : ''}`}
              >
                <div className="learn-about-us-image">
                  {tab.image && (
                    <Image
                      src={getImageSrc(tab.image)}
                      alt={tab.tabTitle}
                      width={600}
                      height={400}
                      style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
                    />
                  )}
                </div>
                <div className="learn-about-us-text">
                  <h3 className="learn-about-us-headline">{tab.headline}</h3>
                  <p className="learn-about-us-description">
                    {extractTextFromContent(tab.content)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
