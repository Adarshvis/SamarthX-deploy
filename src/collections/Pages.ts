import type { CollectionConfig } from 'payload'
import { HeroBlock } from '../blocks/HeroBlock'
import { KeyStatsBlock } from '../blocks/KeyStatsBlock'
import { SchoolAnalysisBlock } from '../blocks/SchoolAnalysisBlock'
import { LearnMoreAboutUsBlock } from '../blocks/LearnMoreAboutUsBlock'
import { EventsListingBlock } from '../blocks/EventsListingBlock'
import { ContactFormBlock } from '../blocks/ContactFormBlock'

export const Pages: CollectionConfig = {
       slug: 'pages',
       admin: {
              useAsTitle: 'title',
              defaultColumns: ['title', 'slug', 'status', 'updatedAt'],
       },
       access: {
              read: () => true,
       },
       fields: [
              {
                     name: 'title',
                     type: 'text',
                     label: 'Page Title',
                     required: true,
              },
              {
                     name: 'slug',
                     type: 'text',
                     label: 'URL Slug',
                     required: true,
                     unique: true,
                     admin: {
                            position: 'sidebar',
                     },
              },
              {
                     name: 'status',
                     type: 'select',
                     label: 'Status',
                     options: [
                            { label: 'Draft', value: 'draft' },
                            { label: 'Published', value: 'published' },
                     ],
                     defaultValue: 'draft',
                     admin: {
                            position: 'sidebar',
                     },
              },
              {
                     name: 'menuOrder',
                     type: 'number',
                     label: 'Menu Order',
                     admin: {
                            description: 'Lower numbers appear first in navigation menu (e.g., 1, 2, 3...)',
                            position: 'sidebar',
                     },
                     defaultValue: 999,
              },
              {
                     name: 'linkType',
                     type: 'select',
                     label: 'Link Type',
                     options: [
                            { label: 'Internal Page', value: 'internal' },
                            { label: 'External Link', value: 'external' },
                     ],
                     defaultValue: 'internal',
                     admin: {
                            description: 'Choose whether this links to an internal page or external URL',
                            position: 'sidebar',
                     },
              },
              {
                     name: 'externalUrl',
                     type: 'text',
                     label: 'External URL',
                     admin: {
                            description: 'Enter the full URL (e.g., https://example.com)',
                            position: 'sidebar',
                            condition: (data) => data.linkType === 'external',
                     },
              },
              {
                     name: 'layout',
                     type: 'blocks',
                     label: 'Page Layout',
                     blocks: [
                            HeroBlock,
                            KeyStatsBlock,
                            SchoolAnalysisBlock,
                            LearnMoreAboutUsBlock,
                            EventsListingBlock,
                            ContactFormBlock,
                     ],
              },
              {
                     name: 'seo',
                     type: 'group',
                     label: 'SEO Settings',
                     fields: [
                            {
                                   name: 'metaTitle',
                                   type: 'text',
                                   label: 'Meta Title',
                            },
                            {
                                   name: 'metaDescription',
                                   type: 'textarea',
                                   label: 'Meta Description',
                            },
                            {
                                   name: 'ogImage',
                                   type: 'upload',
                                   relationTo: 'media',
                                   label: 'Open Graph Image',
                            },
                     ],
              },
       ],
}