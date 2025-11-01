'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { getImageSrc } from '@/utils/mediaUtils'

interface ContactFormSectionProps {
  block: {
    sectionTitle?: string
    introText?: string
    contactInfo?: {
      govLogo?: any
      councilLogo?: any
      organizationName?: string
      councilName?: string
      address?: string
      phone?: string
      email?: string
    }
    formFields?: {
      firstName?: {
        label?: string
        placeholder?: string
        required?: boolean
      }
      lastName?: {
        label?: string
        placeholder?: string
        required?: boolean
      }
      email?: {
        label?: string
        placeholder?: string
        required?: boolean
      }
      phone?: {
        label?: string
        placeholder?: string
        required?: boolean
        countryCode?: string
      }
      jobTitle?: {
        label?: string
        placeholder?: string
        required?: boolean
      }
      schoolDistrict?: {
        label?: string
        placeholder?: string
        required?: boolean
      }
      message?: {
        label?: string
        placeholder?: string
        required?: boolean
      }
      submitButton?: {
        text?: string
      }
    }
  }
}

export const ContactFormSection: React.FC<ContactFormSectionProps> = ({ block }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    jobTitle: '',
    schoolDistrict: '',
    message: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Handle form submission here
  }

  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* Contact Information */}
        <div className="contact-info">
          <div className="contact-logos">
            {block.contactInfo?.govLogo && (
              <div className="gov-logo-container">
                <Image
                  src={getImageSrc(block.contactInfo.govLogo)}
                  alt="Government Logo"
                  className="gov-logo"
                  width={120}
                  height={180}
                  style={{ objectFit: 'contain' }}
                />
              </div>
            )}
            {block.contactInfo?.councilLogo && (
              <div className="council-logo-container">
                <Image
                  src={getImageSrc(block.contactInfo.councilLogo)}
                  alt="Council Logo"
                  className="council-logo"
                  width={160}
                  height={160}
                  style={{ objectFit: 'contain' }}
                />
              </div>
            )}
          </div>
          
          <div className="contact-details">
            <h3 className="organization-name">{block.contactInfo?.organizationName}</h3>
            <h4 className="council-name">{block.contactInfo?.councilName}</h4>
            <p className="contact-address">{block.contactInfo?.address}</p>
            <p className="contact-phone-email">{block.contactInfo?.phone}</p>
            <p className="contact-phone-email">{block.contactInfo?.email}</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-container">
          <div className="contact-form-header">
            <h2 className="contact-form-title">{block.sectionTitle || 'Get In Touch'}</h2>
            <p className="contact-form-intro">{block.introText}</p>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-fields">
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="firstName">
                    {block.formFields?.firstName?.label || 'First Name*'}
                  </label>
                  <div className="form-input-container">
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="form-input"
                      placeholder={block.formFields?.firstName?.placeholder || 'First Name'}
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required={block.formFields?.firstName?.required}
                    />
                  </div>
                </div>
                
                <div className="form-field">
                  <label className="form-label" htmlFor="lastName">
                    {block.formFields?.lastName?.label || 'Last Name*'}
                  </label>
                  <div className="form-input-container">
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="form-input"
                      placeholder={block.formFields?.lastName?.placeholder || 'Last Name'}
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required={block.formFields?.lastName?.required}
                    />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="email">
                    {block.formFields?.email?.label || 'Email*'}
                  </label>
                  <div className="form-input-container">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-input"
                      placeholder={block.formFields?.email?.placeholder || 'your.email@example.com'}
                      value={formData.email}
                      onChange={handleInputChange}
                      required={block.formFields?.email?.required}
                    />
                  </div>
                </div>
                
                <div className="form-field">
                  <label className="form-label" htmlFor="phone">
                    {block.formFields?.phone?.label || 'Phone Number*'}
                  </label>
                  <div className="phone-field">
                    <span className="phone-prefix">
                      {block.formFields?.phone?.countryCode || '+91'}
                      <span className="caret-down">▼</span>
                    </span>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="phone-input"
                      placeholder={block.formFields?.phone?.placeholder || 'Phone Number'}
                      value={formData.phone}
                      onChange={handleInputChange}
                      required={block.formFields?.phone?.required}
                    />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="jobTitle">
                    {block.formFields?.jobTitle?.label || 'Job Title*'}
                  </label>
                  <div className="form-input-container">
                    <input
                      type="text"
                      id="jobTitle"
                      name="jobTitle"
                      className="form-input"
                      placeholder={block.formFields?.jobTitle?.placeholder || 'Job Title'}
                      value={formData.jobTitle}
                      onChange={handleInputChange}
                      required={block.formFields?.jobTitle?.required}
                    />
                  </div>
                </div>
                
                <div className="form-field">
                  <label className="form-label" htmlFor="schoolDistrict">
                    {block.formFields?.schoolDistrict?.label || 'School/District*'}
                  </label>
                  <div className="form-input-container">
                    <input
                      type="text"
                      id="schoolDistrict"
                      name="schoolDistrict"
                      className="form-input"
                      placeholder={block.formFields?.schoolDistrict?.placeholder || 'School/District'}
                      value={formData.schoolDistrict}
                      onChange={handleInputChange}
                      required={block.formFields?.schoolDistrict?.required}
                    />
                  </div>
                </div>
              </div>

              <div className="form-field full-width">
                <label className="form-label" htmlFor="message">
                  {block.formFields?.message?.label || 'How can we help?'}
                </label>
                <div className="form-textarea-container">
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder={block.formFields?.message?.placeholder || 'Tell us how we can help you...'}
                    value={formData.message}
                    onChange={handleInputChange}
                    required={block.formFields?.message?.required}
                  />
                  <div className="textarea-resize-handle">
                    <div className="resize-icon"></div>
                  </div>
                </div>
              </div>
            </div>

            <button type="submit" className="submit-button">
              {block.formFields?.submitButton?.text || 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
