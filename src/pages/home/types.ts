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

export interface OtherProject {
  title: string;
  description: string;
  cover: string;
  url: string;
  stacks: string[];
}

export interface ContributionHighlight {
  title: string;
  description: string;
}

export interface Contribution {
  title: string;
  description: string;
  url: string;
  logo: string;
  highlights: ContributionHighlight[];
}
