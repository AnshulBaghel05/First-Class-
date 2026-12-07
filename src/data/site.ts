import rawSite from '../../content/site.json';

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  pageTitle: string;
  category: 'driveway' | 'house' | 'deck' | 'fence' | 'roof' | 'commercial' | string;
  chipLabel: string;
  tagline: string;
  startingPrice: string;
  priceFactors: string;
  methodType: string;
  methodSummary: string;
  intro: string;
  whatWeClean: string[];
  howWeDoIt: string;
  commonProblems: string[];
  faqs: ServiceFaq[];
}

export interface AreaItem {
  slug: string;
  name: string;
  state: string;
  summary: string;
  localCopy: string;
  topServices: string[];
  localFaq: ServiceFaq;
  zipCodes: string[];
}

export interface GalleryPair {
  id: string;
  surface: string;
  category: string;
  town: string;
  note?: string;
  beforeImage: string;
  afterImage: string;
}

export interface ReviewItem {
  id: string;
  reviewer: string; // e.g. "Jason M."
  platform: 'Google' | 'Facebook' | 'Nextdoor' | string;
  date: string;
  rating: number;
  text: string;
  sourceUrl: string;
  serviceCategory?: string;
  areaSlug?: string;
  jobPhoto?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  publishedAt: string;
  summary: string;
  relatedServiceSlug: string;
  sections: { heading: string; body: string }[];
}

export interface SiteConfig {
  business: {
    name: string;
    shortName: string;
    siteUrl: string;
    logoSvgPath: string;
    phoneDisplay: string;
    phoneHref: string;
    smsOffered: boolean;
    smsDisplay: string;
    smsHref: string;
    leadEmail: string;
    webhookUrl: string;
    city: string;
    state: string;
    cityRegion: string;
    streetAddress: string;
    hasPublicAddress: boolean;
    hours: string;
    responseTime: string;
    replyMethod: string;
    schedulingWindow: string;
    noHomeNeededConfirmed: boolean;
    noSurpriseFeesConfirmed: boolean;
    freeEstimatesConfirmed: boolean;
    acceptedZips: string[];
    mapImagePath: string;
    mapEmbedUrl: string;
    serviceAreaAskConfirmed: boolean;
  };
  verification: {
    googleRating: {
      verified: boolean;
      rating: string;
      count: string;
      date: string;
    };
    insured: {
      verified: boolean;
      label: string;
      coverageDetail: string;
      proofPdfUrl: string;
    };
    licensed: {
      verified: boolean;
      requiredInState: boolean;
      licenseNumber: string;
    };
    yearsInBusiness: {
      verified: boolean;
      years: string;
    };
    satisfactionGuarantee: {
      verified: boolean;
      wording: string;
    };
    methodsConfirmed: boolean;
    methodsNote: string;
    galleryPermissionConfirmed: boolean;
    fenceAfternoonConfirmed: boolean;
  };
  owner: {
    verified: boolean;
    firstName: string;
    yearStarted: string;
    hometown: string;
    detail: string;
    story: string;
    equipmentNote: string;
    ownerPhoto: string;
    truckPhoto: string;
  };
  social: {
    facebook: string;
    facebookLabel: string;
    instagram: string;
    googleBusinessProfile: string;
    youtube: string;
    nextdoor: string;
    tiktok: string;
    googleReviewUrl: string;
  };
  services: ServiceItem[];
  areas: AreaItem[];
  gallery: {
    heroPair: GalleryPair;
    items: GalleryPair[];
  };
  reviews: ReviewItem[];
  faqs: ServiceFaq[];
  blogPosts: BlogPost[];
}

export const site = rawSite as SiteConfig;

export function getFenceTagline(service: ServiceItem): string {
  if (service.slug === 'fence-cleaning' && site.verification.fenceAfternoonConfirmed) {
    return 'Gray, mossy fence to clean in an afternoon.';
  }
  return service.tagline;
}

export function getActiveSocialLinks() {
  const links: { network: string; label: string; url: string }[] = [];
  if (site.social.facebook) {
    links.push({ network: 'facebook', label: 'Facebook', url: site.social.facebook });
  }
  if (site.social.instagram) {
    links.push({ network: 'instagram', label: 'Instagram', url: site.social.instagram });
  }
  if (site.social.googleBusinessProfile) {
    links.push({ network: 'google', label: 'Google Business Profile', url: site.social.googleBusinessProfile });
  }
  if (site.social.youtube) {
    links.push({ network: 'youtube', label: 'YouTube', url: site.social.youtube });
  }
  if (site.social.nextdoor) {
    links.push({ network: 'nextdoor', label: 'Nextdoor', url: site.social.nextdoor });
  }
  if (site.social.tiktok) {
    links.push({ network: 'tiktok', label: 'TikTok', url: site.social.tiktok });
  }
  return links;
}

export function hasAnyVerifiedCredential(): boolean {
  const v = site.verification;
  return Boolean(
    v.insured.verified ||
      (v.licensed.requiredInState && v.licensed.verified) ||
      v.yearsInBusiness.verified ||
      v.satisfactionGuarantee.verified
  );
}
