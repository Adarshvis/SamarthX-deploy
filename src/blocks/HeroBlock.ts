import type { Block } from 'payload'

export const HeroBlock: Block = {
       slug: 'heroBlock',
       labels: {
              singular: 'Hero Block',
              plural: 'Hero Blocks',
       },
       fields: [
              {
                     name: 'heroImage',
                     type: 'upload',
                     relationTo: 'media',
                     label: 'Hero Image/Graphic',
                     required: true,
                     admin: {
                            description: 'Line-art illustration of children running/jumping (470x220px)',
                     },
              },
              {
                     name: 'headline',
                     type: 'text',
                     label: 'Headline',
                     required: true,
                     defaultValue: 'Transformative Governance in School Education',
              },
              {
                     name: 'subHeadline',
                     type: 'text',
                     label: 'Sub-headline',
                     defaultValue: 'A Unified-Platform Solution for Schools, Government, Students, and Parents.',
              },
              {
                     name: 'primaryButton',
                     type: 'group',
                     label: 'Primary Button (Login)',
                     fields: [
                            {
                                   name: 'label',
                                   type: 'text',
                                   label: 'Button Label',
                                   defaultValue: 'Login',
                            },
                            {
                                   name: 'url',
                                   type: 'text',
                                   label: 'Button URL',
                                   defaultValue: '#',
                            },
                            {
                                   name: 'icon',
                                   type: 'select',
                                   label: 'Icon',
                                   options: [
                                          { label: 'Angle Down', value: 'angle-down' },
                                          { label: 'Arrow Right', value: 'arrow-right' },
                                          { label: 'None', value: 'none' },
                                   ],
                                   defaultValue: 'angle-down',
                            },
                     ],
              },
              {
                     name: 'secondaryButton',
                     type: 'group',
                     label: 'Secondary Button (Learn More)',
                     fields: [
                            {
                                   name: 'label',
                                   type: 'text',
                                   label: 'Button Label',
                                   defaultValue: 'Learn More',
                            },
                            {
                                   name: 'url',
                                   type: 'text',
                                   label: 'Button URL',
                                   defaultValue: '#',
                            },
                            {
                                   name: 'icon',
                                   type: 'select',
                                   label: 'Icon',
                                   options: [
                                          { label: 'Angle Down', value: 'angle-down' },
                                          { label: 'Arrow Right', value: 'arrow-right' },
                                          { label: 'None', value: 'none' },
                                   ],
                                   defaultValue: 'arrow-right',
                            },
                     ],
              },
       ],
}
