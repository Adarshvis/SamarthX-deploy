import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  label: 'Site Settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      label: 'Site Name',
      defaultValue: 'SamX - Educational Platform',
    },
    {
      name: 'siteDescription',
      type: 'textarea',
      label: 'Site Description',
      defaultValue: 'Transformative Governance in School Education',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Site Logo',
    },
    // Header configuration used by the frontend Header component
    {
      name: 'header',
      label: 'Header',
      type: 'group',
      fields: [
        {
          name: 'mainLogo',
          type: 'upload',
          relationTo: 'media',
          label: 'Main Logo',
        },
        {
          name: 'governmentSection',
          label: 'Government Section',
          type: 'group',
          fields: [
            {
              name: 'leftLogo',
              type: 'upload',
              relationTo: 'media',
              label: 'Left Logo',
            },
            {
              name: 'centerLogo',
              type: 'upload',
              relationTo: 'media',
              label: 'Center Logo (Ministry of Education)',
            },
            {
              name: 'rightLogo',
              type: 'upload',
              relationTo: 'media',
              label: 'Right Logo',
            },
          ],
        },
        {
          name: 'searchBar',
          label: 'Search Bar',
          type: 'group',
          fields: [
            {
              name: 'enabled',
              type: 'checkbox',
              label: 'Enabled',
              defaultValue: false,
            },
            {
              name: 'placeholder',
              type: 'text',
              label: 'Placeholder',
              defaultValue: 'Search…',
            },
          ],
        },
      ],
    },
    // Footer configuration used by the frontend Footer component
    {
      name: 'footer',
      label: 'Footer',
      type: 'group',
      fields: [
        {
          name: 'usefulLinks',
          type: 'group',
          label: 'Useful Links Section',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Section Title',
              defaultValue: 'UseFul Links',
            },
            {
              name: 'links',
              type: 'array',
              label: 'Links',
              required: false,
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  label: 'Link Label',
                  required: true,
                },
                {
                  name: 'url',
                  type: 'text',
                  label: 'Link URL',
                  required: false,
                },
              ],
            },
          ],
        },
        {
          name: 'contactInfo',
          type: 'group',
          label: 'Contact Information',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Section Title',
              defaultValue: 'Contact Us',
            },
            {
              name: 'address',
              type: 'textarea',
              label: 'Address',
              defaultValue: 'Institute of Informatics & Communication\nUniversity of Delhi South Campus\nDelhi – 110021',
            },
            {
              name: 'email',
              type: 'email',
              label: 'Email Address',
              defaultValue: 'samarthx@du.ac.in',
            },
          ],
        },
        {
          name: 'socialMedia',
          type: 'group',
          label: 'Social Media Section',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Section Title',
              defaultValue: 'Social Media',
            },
            {
              name: 'platforms',
              type: 'array',
              label: 'Social Media Platforms',
              required: false,
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  label: 'Platform',
                  options: [
                    { label: 'LinkedIn', value: 'linkedin' },
                    { label: 'Instagram', value: 'instagram' },
                    { label: 'YouTube', value: 'youtube' },
                    { label: 'Twitter', value: 'twitter' },
                    { label: 'Facebook', value: 'facebook' },
                  ],
                  required: true,
                },
                {
                  name: 'handle',
                  type: 'text',
                  label: 'Handle/Username',
                  required: true,
                },
                {
                  name: 'url',
                  type: 'text',
                  label: 'Profile URL',
                  required: false,
                },
              ],
            },
          ],
        },
        {
          name: 'logos',
          type: 'group',
          label: 'Logo Section',
          fields: [
            {
              name: 'governmentLogo',
              type: 'upload',
              relationTo: 'media',
              label: 'Government Logo',
            },
            {
              name: 'brandLogo',
              type: 'upload',
              relationTo: 'media',
              label: 'Brand Logo',
            },
            {
              name: 'brandName',
              type: 'text',
              label: 'Brand Name',
            },
            {
              name: 'brandSubtitle',
              type: 'text',
              label: 'Brand Subtitle',
            },
          ],
        },
        {
          name: 'footerBottom',
          type: 'group',
          label: 'Footer Bottom',
          fields: [
            {
              name: 'copyright',
              type: 'text',
              label: 'Copyright Text',
            },
            {
              name: 'poweredBy',
              type: 'text',
              label: 'Powered By Text',
            },
          ],
        },
      ],
    },
  ],
};
