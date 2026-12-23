export interface StoreUrls {
  appStoreUrl?: string;
  playStoreUrl?: string;
  websiteUrl?: string;
}

export interface Screenshot {
  src: string;
  alt: string;
}

export interface SelectedWork extends StoreUrls {
  title: string;
  description: string;
  icon: string;
  techs: string[];
  screenshots: Screenshot[];
  isScreenshotWide?: boolean;
}

export interface FeaturedWork {
  video: string;
  project: SelectedWork;
}

export interface OtherProject {
  title: string;
  description: string;
  cover: string;
  url: string;
  stacks: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
