'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Page } from '@/payload-types'
import type { SiteSettingsUI } from '@/types/site-settings-ui'
import { getImageSrc } from '@/utils/mediaUtils'
import styles from './Header.module.css'

interface HeaderProps {
       siteSettings: SiteSettingsUI
       pages?: Page[]
}

export const Header: React.FC<HeaderProps> = ({ siteSettings, pages = [] }) => {
       const { header } = siteSettings
       const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

       const toggleMobileMenu = () => {
              setIsMobileMenuOpen(!isMobileMenuOpen)
       }

       return (
              <header className={styles.header}>
                     <div className={styles.headerContainer}>
                            {/* Mobile Hamburger Menu */}
                            <button
                                   className={styles.hamburger}
                                   onClick={toggleMobileMenu}
                                   aria-label="Toggle mobile menu"
                            >
                                   <div className={styles.hamburgerIcon}>
                                          <span></span>
                                          <span></span>
                                          <span></span>
                                   </div>
                            </button>

                            {/* Main Logo Section */}
                            <div className={styles.mainLogo}>
                                  {(() => {
                                         const logo = header?.mainLogo;
                                         const logoSrc = logo ? getImageSrc(logo) : null;
                                         return logoSrc ? (
                                                <div className={styles.mainLogoImage}>
                                                       <img
                                                              src={logoSrc}
                                                              alt="Main Logo"
                                                              width={230}
                                                              height={75}
                                                              style={{ objectFit: 'contain' }}
                                                       />
                                                </div>
                                         ) : (
                                                <div className={styles.logoPlaceholder}>
                                                       <span>Upload Main Logo</span>
                                                </div>
                                         )
                                  })()}
                            </div>

                            {/* Government Section */}
                            <div className={styles.governmentSection}>
                                   {(() => {
                                        const leftLogo = header?.governmentSection?.leftLogo;
                                        const leftLogoSrc = leftLogo ? getImageSrc(leftLogo) : null;
                                        return leftLogoSrc ? (
                                               <div className={styles.leftLogo}>
                                                      <img
                                                             src={leftLogoSrc}
                                                             alt="Government Logo"
                                                             width={53}
                                                             height={54}
                                                             style={{ objectFit: 'contain' }}
                                                      />
                                               </div>
                                        ) : null
                                 })()}
                                  {(() => {
                                        const centerLogo = header?.governmentSection?.centerLogo;
                                        const centerLogoSrc = centerLogo ? getImageSrc(centerLogo) : null;
                                        return centerLogoSrc ? (
                                               <div className={styles.centerLogo}>
                                                      <img
                                                             src={centerLogoSrc}
                                                             alt="Ministry of Education Logo"
                                                             width={200}
                                                             height={54}
                                                             style={{ objectFit: 'contain' }}
                                                      />
                                               </div>
                                        ) : null
                                 })()}
                                  {(() => {
                                        const rightLogo = header?.governmentSection?.rightLogo;
                                        const rightLogoSrc = rightLogo ? getImageSrc(rightLogo) : null;
                                         return rightLogoSrc ? (
                                                <div className={styles.rightLogo}>
                                                       <img
                                                              src={rightLogoSrc}
                                                              alt="Council Logo"
                                                              width={53}
                                                              height={54}
                                                              style={{ objectFit: 'contain' }}
                                                       />
                                                </div>
                                        ) : null
                                 })()}
                            </div>

                            {/* Search Bar */}
                            {header?.searchBar?.enabled && (
                                   <div className={styles.searchBar}>
                                          <div style={{ left: 14.40, top: 6, position: 'absolute', color: 'var(--Grey-Grey700, #5A6370)', fontSize: 18, fontFamily: 'Font Awesome 6 Pro', fontWeight: '900', wordWrap: 'break-word', display: 'flex', alignItems: 'center', height: '28px' }}>
                                                 <i className="fas fa-search"></i>
                                          </div>
                                          <input
                                                 type="text"
                                                 placeholder={header?.searchBar?.placeholder || 'Placeholder'}
                                                 style={{ left: 47.63, top: 8.75, position: 'absolute', color: 'var(--Grey-Grey400, #A3ACB8)', fontSize: 17.22, fontFamily: 'Hanken Grotesk', fontWeight: '400', wordWrap: 'break-word', background: 'transparent', border: 'none', outline: 'none', width: '200px' }}
                                          />
                                   </div>
                            )}
                     </div>

                     {/* Desktop Navigation Menu */}
                     <div className={styles.desktopNav}>
                            <div className={styles.navContainer}>
                                   {pages
                                          .filter(page => page.status === 'published')
                                          .sort((a, b) => (a.menuOrder || 999) - (b.menuOrder || 999))
                                          .map((page, index) => {
                                                 const href = page.linkType === 'external'
                                                        ? page.externalUrl || '#'
                                                        : page.slug === 'home' ? '/' : `/${page.slug}`
                                                 const isFirstPage = index === 0

                                                 if (page.linkType === 'external') {
                                                        return (
                                                               <a key={page.id} href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                                                      <div style={{
                                                                             width: isFirstPage ? 82 : 'auto',
                                                                             height: 58,
                                                                             borderBottom: isFirstPage ? '3px var(--Primary-Blue500, #1A73E9) solid' : 'none',
                                                                             borderRadius: isFirstPage ? 0 : 4,
                                                                             justifyContent: 'center',
                                                                             alignItems: 'center',
                                                                             gap: 10,
                                                                             display: 'flex',
                                                                             position: 'relative'
                                                                      }}>
                                                                             <div style={{
                                                                                    color: isFirstPage ? 'var(--Primary-Blue500, #1A73E9)' : 'var(--Grey-Grey900, #363B42)',
                                                                                    fontSize: 20,
                                                                                    fontFamily: 'Noto Sans',
                                                                                    fontWeight: '500',
                                                                                    wordWrap: 'break-word'
                                                                             }}>
                                                                                    {page.title}
                                                                             </div>
                                                                      </div>
                                                               </a>
                                                        )
                                                 }

                                                 return (
                                                        <Link key={page.id} href={href} style={{ textDecoration: 'none' }}>
                                                               <div style={{
                                                                      width: isFirstPage ? 82 : 'auto',
                                                                      height: 58,
                                                                      borderBottom: isFirstPage ? '3px var(--Primary-Blue500, #1A73E9) solid' : 'none',
                                                                      borderRadius: isFirstPage ? 0 : 4,
                                                                      justifyContent: 'center',
                                                                      alignItems: 'center',
                                                                      gap: 10,
                                                                      display: 'flex',
                                                                      position: 'relative'
                                                               }}>
                                                                      <div style={{
                                                                             color: isFirstPage ? 'var(--Primary-Blue500, #1A73E9)' : 'var(--Grey-Grey900, #363B42)',
                                                                             fontSize: 20,
                                                                             fontFamily: 'Noto Sans',
                                                                             fontWeight: '500',
                                                                             wordWrap: 'break-word'
                                                                      }}>
                                                                             {page.title}
                                                                      </div>
                                                               </div>
                                                        </Link>
                                                 )
                                          })}
                            </div>
                     </div>

                     {/* Mobile Navigation Menu */}
                     <div className={`${styles.mobileNav} ${isMobileMenuOpen ? styles.mobileNavOpen : ''}`}>
                            <div className={styles.mobileNavContent}>
                                   {pages
                                          .filter(page => page.status === 'published')
                                          .sort((a, b) => (a.menuOrder || 999) - (b.menuOrder || 999))
                                          .map((page, index) => {
                                                 const href = page.linkType === 'external'
                                                        ? page.externalUrl || '#'
                                                        : page.slug === 'home' ? '/' : `/${page.slug}`
                                                 const isFirstPage = index === 0

                                                 if (page.linkType === 'external') {
                                                        return (
                                                               <a
                                                                      key={page.id}
                                                                      href={href}
                                                                      target="_blank"
                                                                      rel="noopener noreferrer"
                                                                      className={styles.mobileNavLink}
                                                                      onClick={() => setIsMobileMenuOpen(false)}
                                                               >
                                                                      <span className={isFirstPage ? styles.mobileNavLinkActive : ''}>
                                                                             {page.title}
                                                                      </span>
                                                               </a>
                                                        )
                                                 }

                                                 return (
                                                        <Link
                                                               key={page.id}
                                                               href={href}
                                                               className={styles.mobileNavLink}
                                                               onClick={() => setIsMobileMenuOpen(false)}
                                                        >
                                                               <span className={isFirstPage ? styles.mobileNavLinkActive : ''}>
                                                                      {page.title}
                                                               </span>
                                                        </Link>
                                                 )
                                          })}
                            </div>
                     </div>
              </header>
       )
}