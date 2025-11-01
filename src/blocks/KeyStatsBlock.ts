import type { Block } from 'payload'

export const KeyStatsBlock: Block = {
       slug: 'keyStatsBlock',
       labels: {
              singular: 'Key Statistics Block',
              plural: 'Key Statistics Blocks',
       },
       fields: [
              {
                     name: 'stats',
                     type: 'array',
                     label: 'Statistics',
                     minRows: 4,
                     maxRows: 4,
                     fields: [
                            {
                                   name: 'icon',
                                   type: 'upload',
                                   relationTo: 'media',
                                   label: 'Icon',
                                   required: true,
                                   admin: {
                                          description: 'Upload icon (graduation cap, star, person, checkmark)',
                                   },
                            },
                            {
                                   name: 'value',
                                   type: 'text',
                                   label: 'Value (e.g., 1.2 Cr)',
                                   required: true,
                            },
                            {
                                   name: 'label',
                                   type: 'text',
                                   label: 'Label (e.g., Students)',
                                   required: true,
                            },
                     ],
              },
       ],
}








