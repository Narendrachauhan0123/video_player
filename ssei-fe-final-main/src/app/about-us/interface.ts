export interface ImageFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  path: string | null;
  width: number;
  height: number;
  size: number;
  sizeInBytes: number;
  url: string;
}

export interface ImageIcon {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string;
  caption: string;
  width: number;
  height: number;
  formats: {
    thumbnail?: ImageFormat;
    small?: ImageFormat;
    [key: string]: ImageFormat | undefined;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: object;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface ImpactItem {
  id: number;
  content: string;
  icon: ImageIcon;
}

export interface MissionItem {
  id: number;
  content: string;
}

export interface Quote {
  id: number;
  title: string;
  body: string;
  author: string;
}

export interface StoryData {
  id: number;
  documentId: string;
  headline: string;
  long_headline: string;
  title: string;
  description: string;
  impact_title: string;
  quote: Quote[];
  impact: ImpactItem[];
  profile?: ImageIcon | null;
  vision: string;
  mission_title: string;
  mission_items: MissionItem[];
  vision_mission_title: string;
  why_choose_features?: WhyChooseFeature[];
  achievements_title?: string;
  achievements_description?: string;
  achievements?: AchievementItem[];
  about_us_section_title?: string;
  about_us_section_subtitle?: string;
  about_us_section_description?: string;
  about_us_rank_holders?: RankHolder[];
  advantage?: Advantage[];
  success_toolkit?: SuccessToolkit[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

// export interface StoryResponse {
//   data: StoryData;
//   meta: Record<string, unknown>;
// }


export interface EducatorProfile {
  id: number;
  documentId: string;
  name: string;
  about: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  linkedin_link: string | null;
}

export interface WhyChooseFeature {
  id: number;
  title: string;
  description: string;
  icon?: ImageIcon | null;
}

export interface AchievementItem {
  id: number;
  title: string;
  description: string;
  icon?: ImageIcon | null;
}

export interface RankHolder {
  id: number;
  fullName: string;
  rank: number;
  exam: string;
  description: string;
  image: ImageIcon;
  isFocused?: boolean;
}

export interface Advantage {
  title: string;
  content: string;
  icon: IMedia;
}

export interface SuccessToolkit {
  id: number;
  title: string;
  items: ToolkitItem[];
}

export interface ToolkitItem {
  id: number;
  name: string;
}

interface Format {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  path: string | null;
  width: number;
  height: number;
  size: number;
  sizeInBytes: number;
  url: string;
}

export interface IMedia {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string;
  caption: string;
  width: number;
  height: number;
  formats: {
    thumbnail?: Format;
    small?: Format;
    [key: string]: Format | undefined;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: Record<string, string>;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}