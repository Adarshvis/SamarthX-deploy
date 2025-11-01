import React from 'react'
import Image from 'next/image'
import styles from './SchoolAnalysisNew.module.css'
import { getImageSrc } from '@/utils/mediaUtils'

interface SchoolAnalysisSectionProps {
  block: {
    title?: string
    backgroundImage?: any
    stateTableData?: {
      title: string
      subtitle: string
      states: Array<{
        rank: number
        stateName: string
        schoolCount: string
      }>
    }
    mapComponent?: {
      mapImage?: any
      mapTitle?: string
    }
    statisticsCards?: {
      nationalDataTitle?: string
      schoolsData?: {
        total: string
        urban: string
        rural: string
      }
      teachersData?: {
        total: string
        male: string
        female: string
      }
      studentsData?: {
        total: string
        boys: string
        girls: string
      }
      impactMetricsTitle?: string
      impactMetrics?: Array<{
        title: string
        primaryLabel?: string
        primaryValue: string
        secondaryLabel?: string
        secondaryValue?: string
      }>
    }
  }
}

export const SchoolAnalysisSection: React.FC<SchoolAnalysisSectionProps> = ({ block }) => {
  const backgroundImageUrl = block.backgroundImage ? getImageSrc(block.backgroundImage) : ''
  
  console.log('School Analysis Block:', block)
  console.log('Background Image:', block.backgroundImage)
  console.log('Background Image URL:', backgroundImageUrl)

  return (
    <div className={styles.schoolAnalysisWrapper}>
      {/* Section Title */}
      <h2 className={styles.schoolAnalysisTitle}>
        {block.title}
      </h2>

      {/* Main Section */}
      <section 
        className={styles.schoolAnalysisSection}
        style={{
          backgroundImage: backgroundImageUrl ? `url("${backgroundImageUrl}")` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className={styles.schoolAnalysisContainer}>
          <div className={styles.schoolAnalysisContent}>
            
            {/* State Table Section */}
            {block.stateTableData && (
              <div className={styles.stateTableSection}>
                <div className={styles.stateTableCard}>
                  {/* Table Header */}
                  <div className={styles.stateTableHeader}>
                    <div className={styles.tableHeaderCell}>
                      <span className={styles.headerText}>{block.stateTableData.title}</span>
                    </div>
                    <div className={styles.tableHeaderCell}>
                      <span className={styles.headerText}>{block.stateTableData.subtitle}</span>
                    </div>
                  </div>

                  {/* Table Body */}
                  <div className={styles.stateTableBody}>
                    <div className={styles.stateTableContent}>
                      {block.stateTableData.states?.map((state, index) => (
                        <div key={index} className={styles.stateTableRow}>
                          <div className={styles.rankCell}>{state.rank}</div>
                          <div className={styles.stateCell}>{state.stateName}</div>
                          <div className={styles.schoolsCell}>{state.schoolCount}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Map Section */}
            {block.mapComponent && (
              <div className={styles.mapSection}>
                <div className={styles.mapContainer}>
                  {block.mapComponent.mapImage ? (
                    <Image
                      src={getImageSrc(block.mapComponent.mapImage)}
                      alt={block.mapComponent.mapTitle || 'Map'}
                      className={styles.mapImage}
                      width={500}
                      height={400}
                    />
                  ) : (
                    <div className={styles.mapPlaceholder}>
                      {block.mapComponent.mapTitle || 'Map'}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Statistics Section */}
            {block.statisticsCards && (
              <div className={styles.statisticsSection}>
                
                {/* National Statistics Card */}
                <div className={styles.statisticsCard}>
                  <div className={styles.cardHeader}>
                    <h3 className={styles.cardTitle}>
                      {block.statisticsCards.nationalDataTitle}
                    </h3>
                  </div>
                  
                  <div className={styles.nationalStatsContent}>
                    {/* Schools Data */}
                    {block.statisticsCards.schoolsData && (
                      <div className={styles.nationalStatItem}>
                        <div className={styles.statCategorySection}>
                          <div className={styles.statCategory}>Schools</div>
                          <div className={styles.statTotal}>{block.statisticsCards.schoolsData.total}</div>
                        </div>
                        <div className={styles.statBreakdown}>
                          <div className={styles.breakdownItem}>
                            <div className={styles.breakdownLabel}>Urban</div>
                            <div className={styles.breakdownValue}>{block.statisticsCards.schoolsData.urban}</div>
                          </div>
                          <div className={styles.breakdownItem}>
                            <div className={styles.breakdownLabel}>Rural</div>
                            <div className={styles.breakdownValue}>{block.statisticsCards.schoolsData.rural}</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Teachers Data */}
                    {block.statisticsCards.teachersData && (
                      <div className={styles.nationalStatItem}>
                        <div className={styles.statCategorySection}>
                          <div className={styles.statCategory}>Teachers</div>
                          <div className={styles.statTotal}>{block.statisticsCards.teachersData.total}</div>
                        </div>
                        <div className={styles.statBreakdown}>
                          <div className={styles.breakdownItem}>
                            <div className={styles.breakdownLabel}>Male</div>
                            <div className={styles.breakdownValue}>{block.statisticsCards.teachersData.male}</div>
                          </div>
                          <div className={styles.breakdownItem}>
                            <div className={styles.breakdownLabel}>Female</div>
                            <div className={styles.breakdownValue}>{block.statisticsCards.teachersData.female}</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Students Data */}
                    {block.statisticsCards.studentsData && (
                      <div className={styles.nationalStatItem}>
                        <div className={styles.statCategorySection}>
                          <div className={styles.statCategory}>Students</div>
                          <div className={styles.statTotal}>{block.statisticsCards.studentsData.total}</div>
                        </div>
                        <div className={styles.statBreakdown}>
                          <div className={styles.breakdownItem}>
                            <div className={styles.breakdownLabel}>Boys</div>
                            <div className={styles.breakdownValue}>{block.statisticsCards.studentsData.boys}</div>
                          </div>
                          <div className={styles.breakdownItem}>
                            <div className={styles.breakdownLabel}>Girls</div>
                            <div className={styles.breakdownValue}>{block.statisticsCards.studentsData.girls}</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Impact Metrics Card */}
                {block.statisticsCards.impactMetrics && (
                  <div className={styles.statisticsCard}>
                    <div className={styles.cardHeader}>
                      <h3 className={styles.cardTitle}>
                        {block.statisticsCards.impactMetricsTitle}
                      </h3>
                    </div>
                    
                    <div className={styles.impactMetricsContent}>
                      {block.statisticsCards.impactMetrics.map((metric, index) => (
                        <div key={index} className={styles.impactMetricItem}>
                          <div className={styles.metricName}>{metric.title}</div>
                          
                          {metric.secondaryValue ? (
                            <div className={styles.metricBreakdown}>
                              <div className={styles.metricBreakdownItem}>
                                <div className={styles.metricSubLabel}>{metric.primaryLabel}</div>
                                <div className={styles.metricSubValue}>{metric.primaryValue}</div>
                              </div>
                              <div className={styles.metricBreakdownItem}>
                                <div className={styles.metricSubLabel}>{metric.secondaryLabel}</div>
                                <div className={styles.metricSubValue}>{metric.secondaryValue}</div>
                              </div>
                            </div>
                          ) : (
                            <div className={styles.metricSingleValue}>{metric.primaryValue}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
