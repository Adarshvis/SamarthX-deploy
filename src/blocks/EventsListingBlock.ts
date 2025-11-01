import type { Block } from 'payload'

export const EventsListingBlock: Block = {
       slug: 'eventsListingBlock',
       labels: {
              singular: 'Events Listing Block',
              plural: 'Events Listing Blocks',
       },
       fields: [
              {
                     name: 'sectionTitle',
                     type: 'text',
                     label: 'Section Title',
                     required: true,
                     defaultValue: 'Events',
              },
              {
                     name: 'featuredEvent',
                     type: 'relationship',
                     relationTo: 'events',
                     label: 'Featured Event',
                     admin: {
                            description: 'Select the main event to highlight (e.g., Goa Book Fair)',
                     },
              },
              {
                     name: 'upcomingEvents',
                     type: 'array',
                     label: 'Upcoming Events',
                     admin: {
                            description: 'Select upcoming events to display in the list',
                     },
                     fields: [
                            {
                                   name: 'event',
                                   type: 'relationship',
                                   relationTo: 'events',
                                   label: 'Event',
                            },
                     ],
              },
       ],
}
