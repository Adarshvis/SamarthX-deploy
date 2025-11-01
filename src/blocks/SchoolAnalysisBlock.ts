import type { Block } from 'payload'

export const SchoolAnalysisBlock: Block = {
       slug: 'schoolAnalysisBlock',
       labels: {
              singular: 'School Analysis Block',
              plural: 'School Analysis Blocks',
       },
       fields: [
              {
                     name: 'title',
                     type: 'text',
                     label: 'Section Title',
                     required: true,
                     defaultValue: 'School Analysis',
              },
              {
                     name: 'backgroundImage',
                     type: 'upload',
                     relationTo: 'media',
                     label: 'Background Image',
                     required: true,
                     admin: {
                            description: 'Background image for the school analysis section (1920x807px)',
                     },
              },
              {
                     name: 'stateTableData',
                     type: 'group',
                     label: 'State Table Component',
                     fields: [
                            {
                                   name: 'title',
                                   type: 'text',
                                   label: 'Table Title',
                                   defaultValue: 'State',
                            },
                            {
                                   name: 'subtitle',
                                   type: 'text',
                                   label: 'Table Subtitle',
                                   defaultValue: 'No.of School',
                            },
                            {
                                   name: 'states',
                                   type: 'array',
                                   label: 'State Data',
                                   minRows: 1,
                                   fields: [
                                          {
                                                 name: 'rank',
                                                 type: 'number',
                                                 label: 'Rank',
                                                 required: true,
                                          },
                                          {
                                                 name: 'stateName',
                                                 type: 'text',
                                                 label: 'State Name',
                                                 required: true,
                                          },
                                          {
                                                 name: 'schoolCount',
                                                 type: 'text',
                                                 label: 'Number of Schools',
                                                 required: true,
                                          },
                                   ],
                            },
                     ],
              },
              {
                     name: 'mapComponent',
                     type: 'group',
                     label: 'Map Component',
                     fields: [
                            {
                                   name: 'mapImage',
                                   type: 'upload',
                                   relationTo: 'media',
                                   label: 'Map Image',
                                   required: true,
                                   admin: {
                                          description: 'India map with state-wise data visualization',
                                   },
                            },
                            {
                                   name: 'mapTitle',
                                   type: 'text',
                                   label: 'Map Title',
                                   defaultValue: 'Karnataka',
                            },
                     ],
              },
              {
                     name: 'statisticsCards',
                     type: 'group',
                     label: 'Statistics Cards Component',
                     fields: [
                            {
                                   name: 'nationalDataTitle',
                                   type: 'text',
                                   label: 'National Data Title',
                                   defaultValue: 'All India/National (2023-24)',
                            },
                            {
                                   name: 'schoolsData',
                                   type: 'group',
                                   label: 'Schools Data',
                                   fields: [
                                          {
                                                 name: 'total',
                                                 type: 'text',
                                                 label: 'Total Schools',
                                                 defaultValue: '1471891',
                                          },
                                          {
                                                 name: 'urban',
                                                 type: 'text',
                                                 label: 'Urban Schools',
                                                 defaultValue: '2.60 Lakh',
                                          },
                                          {
                                                 name: 'rural',
                                                 type: 'text',
                                                 label: 'Rural Schools',
                                                 defaultValue: '12.12 Lakh',
                                          },
                                   ],
                            },
                            {
                                   name: 'teachersData',
                                   type: 'group',
                                   label: 'Teachers Data',
                                   fields: [
                                          {
                                                 name: 'total',
                                                 type: 'text',
                                                 label: 'Total Teachers',
                                                 defaultValue: '1471891',
                                          },
                                          {
                                                 name: 'male',
                                                 type: 'text',
                                                 label: 'Male Teachers',
                                                 defaultValue: '45.77 Lakh',
                                          },
                                          {
                                                 name: 'female',
                                                 type: 'text',
                                                 label: 'Female Teachers',
                                                 defaultValue: '58.31 Lakh',
                                          },
                                   ],
                            },
                            {
                                   name: 'studentsData',
                                   type: 'group',
                                   label: 'Students Data',
                                   fields: [
                                          {
                                                 name: 'total',
                                                 type: 'text',
                                                 label: 'Total Students',
                                                 defaultValue: '1471891',
                                          },
                                          {
                                                 name: 'boys',
                                                 type: 'text',
                                                 label: 'Male Students',
                                                 defaultValue: '12.60 Crore',
                                          },
                                          {
                                                 name: 'girls',
                                                 type: 'text',
                                                 label: 'Female Students',
                                                 defaultValue: '11.12 Crore',
                                          },
                                   ],
                            },
                            {
                                   name: 'impactMetricsTitle',
                                   type: 'text',
                                   label: 'Impact Metrics Title',
                                   defaultValue: 'Impact of Various Schemes and Initiatives',
                            },
                            {
                                   name: 'impactMetrics',
                                   type: 'array',
                                   label: 'Impact Metrics',
                                   minRows: 1,
                                   fields: [
                                          {
                                                 name: 'title',
                                                 type: 'text',
                                                 label: 'Metric Title',
                                                 required: true,
                                          },
                                          {
                                                 name: 'primaryLabel',
                                                 type: 'text',
                                                 label: 'Primary Label',
                                          },
                                          {
                                                 name: 'primaryValue',
                                                 type: 'text',
                                                 label: 'Primary Value',
                                                 required: true,
                                          },
                                          {
                                                 name: 'secondaryLabel',
                                                 type: 'text',
                                                 label: 'Secondary Label',
                                          },
                                          {
                                                 name: 'secondaryValue',
                                                 type: 'text',
                                                 label: 'Secondary Value',
                                          },
                                   ],
                            },
                     ],
              },
       ],
}