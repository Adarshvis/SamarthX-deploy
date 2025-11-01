import type { Block } from 'payload'

export const LearnMoreAboutUsBlock: Block = {
       slug: 'learnMoreAboutUsBlock',
       labels: {
              singular: 'Learn More About Us Block',
              plural: 'Learn More About Us Blocks',
       },
       fields: [
              {
                     name: 'sectionTitle',
                     type: 'text',
                     label: 'Section Title',
                     required: true,
                     defaultValue: 'Learn More About Us',
              },
              {
                     name: 'tabs',
                     type: 'array',
                     label: 'Tabs Content',
                     minRows: 6,
                     maxRows: 6,
                     fields: [
                            {
                                   name: 'tabTitle',
                                   type: 'text',
                                   label: 'Tab Title',
                                   required: true,
                                   admin: {
                                          description: 'AI-Driven, Employee, Attendance, Student Performance, Welfare & Incentive, Infrastructure',
                                   },
                            },
                            {
                                   name: 'image',
                                   type: 'upload',
                                   relationTo: 'media',
                                   label: 'Image',
                                   admin: {
                                          description: 'Girl using tablet in computer lab (same image for all tabs)',
                                   },
                            },
                            {
                                   name: 'headline',
                                   type: 'text',
                                   label: 'Headline',
                                   defaultValue: 'Empowering Schools, Transforming Education - AI Driven, Governance-Connected, Future-Ready!',
                            },
                            {
                                   name: 'content',
                                   type: 'richText',
                                   label: 'Content Text',
                                   admin: {
                                          description: 'Descriptive paragraph about the platform transforming education',
                                   },
                            },
                     ],
              },
       ],
}








