import type { CollectionConfig } from 'payload'

export const Events: CollectionConfig = {
       slug: 'events',
       admin: {
              useAsTitle: 'title',
              defaultColumns: ['title', 'startDate', 'status', 'updatedAt'],
       },
       access: {
              read: () => true,
       },
       fields: [
              {
                     name: 'title',
                     type: 'text',
                     label: 'Event Title',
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
                     name: 'featuredImage',
                     type: 'upload',
                     relationTo: 'media',
                     label: 'Featured Image',
                     admin: {
                            description: 'Main image for the event (e.g., book fair photo)',
                     },
              },
              {
                     name: 'thumbnailImage',
                     type: 'upload',
                     relationTo: 'media',
                     label: 'Thumbnail Image',
                     admin: {
                            description: 'Smaller image for event lists (e.g., auditorium image)',
                     },
              },
              {
                     name: 'startDate',
                     type: 'date',
                     label: 'Start Date',
                     required: true,
                     admin: {
                            date: {
                                   pickerAppearance: 'dayOnly',
                            },
                     },
              },
              {
                     name: 'endDate',
                     type: 'date',
                     label: 'End Date',
                     admin: {
                            date: {
                                   pickerAppearance: 'dayOnly',
                            },
                            description: 'Optional, if the event spans multiple days',
                     },
              },
              {
                     name: 'description',
                     type: 'richText',
                     label: 'Event Description',
              },
              {
                     name: 'status',
                     type: 'select',
                     label: 'Status',
                     options: [
                            { label: 'Draft', value: 'draft' },
                            { label: 'Published', value: 'published' },
                            { label: 'Archived', value: 'archived' },
                     ],
                     defaultValue: 'draft',
                     admin: {
                            position: 'sidebar',
                     },
              },
       ],
}








