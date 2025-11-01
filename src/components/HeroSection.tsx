import React from 'react'
import Image from 'next/image'
import { getImageSrc } from '@/utils/mediaUtils'

interface HeroSectionProps {
  block: {
    heroImage?: any
    headline?: string
    subHeadline?: string
    primaryButton?: {
      label: string
      url: string
      icon?: string
    }
    secondaryButton?: {
      label: string
      url: string
      icon?: string
    }
  }
}

export const HeroSection: React.FC<HeroSectionProps> = ({ block }) => {

  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-image-container">
          {block.heroImage && (
            <Image
              src={getImageSrc(block.heroImage)}
              alt="Hero"
              className="hero-image"
              width={470}
              height={220}
              priority
            />
          )}
        </div>
        <h1 className="hero-title">{block.headline}</h1>
        <p className="hero-subtitle">{block.subHeadline}</p>
        <div className="hero-buttons">
          {block.primaryButton && (
            <a href={block.primaryButton.url} className="btn btn-primary">
              {block.primaryButton.label}
            </a>
          )}
          {block.secondaryButton && (
            <a href={block.secondaryButton.url} className="btn btn-secondary">
              {block.secondaryButton.label}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
