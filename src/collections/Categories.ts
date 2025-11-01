import type { CollectionConfig } from 'payload'

export const Categories: CollectionConfig = {
       slug: 'categories',
       admin: {
              useAsTitle: 'name',
              defaultColumns: ['name', 'slug', 'updatedAt'],
       },
       access: {
              read: () => true,
       },
       fields: [
              {
                     name: 'name',
                     type: 'text',
                     label: 'Category Name',
                     required: true,
              },
              {
                     name: 'slug',
                     type: 'text',
                     label: 'URL Slug',
                     required: true,
                     unique: true,
              },
              {
                     name: 'description',
                     type: 'textarea',
                     label: 'Description',
              },
              {
                     name: 'color',
                     type: 'text',
                     label: 'Color (Hex Code)',
                     admin: {
                            description: 'Hex color code for category display (e.g., #FF5733)',
                     },
              },
              {
                     name: 'icon',
                     type: 'upload',
                     relationTo: 'media',
                     label: 'Category Icon',
              },
       ],
}



