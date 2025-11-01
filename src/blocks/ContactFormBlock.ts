import type { Block } from 'payload'

export const ContactFormBlock: Block = {
       slug: 'contactFormBlock',
       labels: {
              singular: 'Contact Form Block',
              plural: 'Contact Form Blocks',
       },
       fields: [
              {
                     name: 'sectionTitle',
                     type: 'text',
                     label: 'Section Title',
                     required: true,
                     defaultValue: 'Get In Touch',
              },
              {
                     name: 'introText',
                     type: 'textarea',
                     label: 'Introductory Text',
                     required: true,
                     defaultValue: 'Our experts will reach out to Schedule a guided demo of our Student information Cloud!',
              },
              {
                     name: 'contactInfo',
                     type: 'group',
                     label: 'Contact Information',
                     fields: [
                            {
                                   name: 'govLogo',
                                   type: 'upload',
                                   relationTo: 'media',
                                   label: 'Government of Goa Logo',
                            },
                            {
                                   name: 'councilLogo',
                                   type: 'upload',
                                   relationTo: 'media',
                                   label: 'Goa State Higher Education Council Logo',
                            },
                            {
                                   name: 'organizationName',
                                   type: 'text',
                                   label: 'Organization Name',
                                   defaultValue: 'GOVERNMENT OF GOA',
                            },
                            {
                                   name: 'councilName',
                                   type: 'text',
                                   label: 'Council Name',
                                   defaultValue: 'Goa State Higher Education Council',
                            },
                            {
                                   name: 'address',
                                   type: 'textarea',
                                   label: 'Address',
                                   defaultValue: 'Goa Education Complex, Alto, Porvorim – Goa',
                            },
                            {
                                   name: 'phone',
                                   type: 'text',
                                   label: 'Phone Number',
                                   defaultValue: 'Tel: 2410824/2415585',
                            },
                            {
                                   name: 'email',
                                   type: 'email',
                                   label: 'Email Address',
                                   defaultValue: 'research-dhe.goa@gov.in',
                            },
                     ],
              },
              {
                     name: 'formFields',
                     type: 'group',
                     label: 'Form Fields Configuration',
                     fields: [
                            {
                                   name: 'firstName',
                                   type: 'group',
                                   label: 'First Name Field',
                                   fields: [
                                          {
                                                 name: 'label',
                                                 type: 'text',
                                                 label: 'Field Label',
                                                 defaultValue: 'First Name*',
                                          },
                                          {
                                                 name: 'placeholder',
                                                 type: 'text',
                                                 label: 'Placeholder Text',
                                                 defaultValue: 'Placeholder',
                                          },
                                          {
                                                 name: 'required',
                                                 type: 'checkbox',
                                                 label: 'Required Field',
                                                 defaultValue: true,
                                          },
                                   ],
                            },
                            {
                                   name: 'lastName',
                                   type: 'group',
                                   label: 'Last Name Field',
                                   fields: [
                                          {
                                                 name: 'label',
                                                 type: 'text',
                                                 label: 'Field Label',
                                                 defaultValue: 'Last Name*',
                                          },
                                          {
                                                 name: 'placeholder',
                                                 type: 'text',
                                                 label: 'Placeholder Text',
                                                 defaultValue: 'Placeholder',
                                          },
                                          {
                                                 name: 'required',
                                                 type: 'checkbox',
                                                 label: 'Required Field',
                                                 defaultValue: true,
                                          },
                                   ],
                            },
                            {
                                   name: 'email',
                                   type: 'group',
                                   label: 'Email Field',
                                   fields: [
                                          {
                                                 name: 'label',
                                                 type: 'text',
                                                 label: 'Field Label',
                                                 defaultValue: 'Email*',
                                          },
                                          {
                                                 name: 'placeholder',
                                                 type: 'text',
                                                 label: 'Placeholder Text',
                                                 defaultValue: 'http://example.com',
                                          },
                                          {
                                                 name: 'required',
                                                 type: 'checkbox',
                                                 label: 'Required Field',
                                                 defaultValue: true,
                                          },
                                   ],
                            },
                            {
                                   name: 'phone',
                                   type: 'group',
                                   label: 'Phone Number Field',
                                   fields: [
                                          {
                                                 name: 'label',
                                                 type: 'text',
                                                 label: 'Field Label',
                                                 defaultValue: 'Phone Number*',
                                          },
                                          {
                                                 name: 'placeholder',
                                                 type: 'text',
                                                 label: 'Placeholder Text',
                                                 defaultValue: 'Placeholder',
                                          },
                                          {
                                                 name: 'required',
                                                 type: 'checkbox',
                                                 label: 'Required Field',
                                                 defaultValue: true,
                                          },
                                          {
                                                 name: 'countryCode',
                                                 type: 'text',
                                                 label: 'Country Code',
                                                 defaultValue: '+91',
                                          },
                                   ],
                            },
                            {
                                   name: 'jobTitle',
                                   type: 'group',
                                   label: 'Job Title Field',
                                   fields: [
                                          {
                                                 name: 'label',
                                                 type: 'text',
                                                 label: 'Field Label',
                                                 defaultValue: 'Job Title*',
                                          },
                                          {
                                                 name: 'placeholder',
                                                 type: 'text',
                                                 label: 'Placeholder Text',
                                                 defaultValue: 'Placeholder',
                                          },
                                          {
                                                 name: 'required',
                                                 type: 'checkbox',
                                                 label: 'Required Field',
                                                 defaultValue: true,
                                          },
                                   ],
                            },
                            {
                                   name: 'schoolDistrict',
                                   type: 'group',
                                   label: 'School/District Field',
                                   fields: [
                                          {
                                                 name: 'label',
                                                 type: 'text',
                                                 label: 'Field Label',
                                                 defaultValue: 'School/District*',
                                          },
                                          {
                                                 name: 'placeholder',
                                                 type: 'text',
                                                 label: 'Placeholder Text',
                                                 defaultValue: 'Placeholder',
                                          },
                                          {
                                                 name: 'required',
                                                 type: 'checkbox',
                                                 label: 'Required Field',
                                                 defaultValue: true,
                                          },
                                   ],
                            },
                            {
                                   name: 'message',
                                   type: 'group',
                                   label: 'Message Field',
                                   fields: [
                                          {
                                                 name: 'label',
                                                 type: 'text',
                                                 label: 'Field Label',
                                                 defaultValue: 'How can we help?',
                                          },
                                          {
                                                 name: 'placeholder',
                                                 type: 'text',
                                                 label: 'Placeholder Text',
                                                 defaultValue: 'Placeholder',
                                          },
                                          {
                                                 name: 'required',
                                                 type: 'checkbox',
                                                 label: 'Required Field',
                                                 defaultValue: false,
                                          },
                                   ],
                            },
                            {
                                   name: 'submitButton',
                                   type: 'group',
                                   label: 'Submit Button',
                                   fields: [
                                          {
                                                 name: 'text',
                                                 type: 'text',
                                                 label: 'Button Text',
                                                 defaultValue: 'Submit',
                                          },
                                   ],
                            },
                     ],
              },
       ],
}
