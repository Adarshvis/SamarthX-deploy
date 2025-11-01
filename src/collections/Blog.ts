import type { CollectionConfig } from 'payload'

export const Blog: CollectionConfig = {
       slug: 'blog',
       admin: {
              useAsTitle: 'title',
              defaultColumns: ['title', 'author', 'status', 'publishedDate', 'updatedAt'],
       },
       access: {
              read: () => true,
       },
       fields: [
              {
                     name: 'title',
                     type: 'text',
                     label: 'Blog Title',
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
                     name: 'excerpt',
                     type: 'textarea',
                     label: 'Excerpt',
                     admin: {
                            description: 'Short description that appears in blog listings',
                     },
              },
              {
                     name: 'featuredImage',
                     type: 'upload',
                     relationTo: 'media',
                     label: 'Featured Image',
              },
              {
                     name: 'content',
                     type: 'richText',
                     label: 'Blog Content',
                     required: true,
              },
              {
                     name: 'author',
                     type: 'relationship',
                     relationTo: 'users',
                     label: 'Author',
                     required: true,
                     admin: {
                            position: 'sidebar',
                     },
              },
              {
                     name: 'categories',
                     type: 'relationship',
                     relationTo: 'categories',
                     label: 'Categories',
                     hasMany: true,
                     admin: {
                            position: 'sidebar',
                     },
              },
              {
                     name: 'tags',
                     type: 'array',
                     label: 'Tags',
                     fields: [
                            {
                                   name: 'tag',
                                   type: 'text',
                                   label: 'Tag',
                                   required: true,
                            },
                     ],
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
                            { label: 'Archived', value: 'archived' },
                     ],
                     defaultValue: 'draft',
                     admin: {
                            position: 'sidebar',
                     },
              },
              {
                     name: 'publishedDate',
                     type: 'date',
                     label: 'Published Date',
                     admin: {
                            position: 'sidebar',
                            date: {
                                   pickerAppearance: 'dayAndTime',
                            },
                     },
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









