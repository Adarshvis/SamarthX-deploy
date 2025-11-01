import type { SiteSetting, Media } from '@/payload-types'

// UI-augmented type for Site Settings with optional header/footer used in frontend
export interface SiteSettingsUI extends SiteSetting {
  header?: {
    mainLogo?: string | Media | null
    governmentSection?: {
      leftLogo?: string | Media | null
      centerLogo?: string | Media | null
      governmentName?: string | null
      councilName?: string | null
      rightLogo?: string | Media | null
    }
    searchBar?: {
      enabled?: boolean | null
      placeholder?: string | null
    }
  }
  footer?: {
    usefulLinks?: {
      title?: string | null
      links?: { label: string; url?: string | null; id?: string | null }[] | null
    }
    contactInfo?: {
      title?: string | null
      address?: string | null
      email?: string | null
    }
    socialMedia?: {
      title?: string | null
      platforms?: { platform: 'linkedin' | 'instagram' | 'youtube' | 'twitter' | 'facebook'; handle: string; url?: string | null; id?: string | null }[] | null
    }
    logos?: {
      governmentLogo?: string | Media | null
      brandLogo?: string | Media | null
      brandName?: string | null
      brandSubtitle?: string | null
    }
    footerBottom?: {
      copyright?: string | null
      poweredBy?: string | null
    }
  }
}
