import React from 'react'
import Image from 'next/image'
import { getImageSrc } from '@/utils/mediaUtils'

interface KeyStatsSectionProps {
  block: {
    stats?: Array<{
      icon?: any
      value: string
      label: string
    }>
  }
}

export const KeyStatsSection: React.FC<KeyStatsSectionProps> = ({ block }) => {

  return (
    <section className="key-stats-section">
      <div className="key-stats-container">
        <div className="key-stats-grid">
          {block.stats?.map((stat, index) => (
            <div key={index} className="key-stat-item">
              {stat.icon && (
                <div className="stat-icon">
                  <Image
                    src={getImageSrc(stat.icon)}
                    alt={stat.label}
                    width={48}
                    height={48}
                  />
                </div>
              )}
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
