export interface HomeRoot {
  data: HomeContent;
  meta: Record<string, unknown>;
}
export interface IIcon {
  title?: string;
  name?: string;
  description?: string;
  profile?: {
    url: string;
  };
}
export interface HomeContent {
  id: number;
  icon: IIcon;
  documentId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  description: string;
  feature_image?: Banner;
  achievement: IAchievement;
  milestones?: IMilestones;
  webinars: Webinar[];
  success_toolkit: SuccessToolkit[];
  cta: ICTA;
  advantage: Advantage[];
  teacher_profile?: TeacherProfile;
  featured_courses?: FeaturedCourses;
  rank_holders?: RankHolders;
  ready_take?: ReadyTake;
  pyramid?: Pyramid;
  footer?: Footer;
}

export interface IAchievement {
  id: number;
  title: string;
  description: string;
  ca_students: string;
  cfa_and_frm_students: string;
  students_trained: string;
  students_pass_rate: string;
  global_alumni: string;
}

export interface IMilestones {
  id: number;
  title: string;
  description: string;
  metrics: IMetric[];
}

export interface IMetric {
  id: number;
  value: string;
  label: string;
  color?: 'primary' | 'secondary' | 'accent';
}

export interface Webinar {
  id: number;
  name: string;
  title: string;
  type: string;
  description: string;
  banner: Banner | null;
  date: string;
}

export interface Banner {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string;
  caption: string;
  width: number;
  height: number;
  formats: ImageFormats;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: unknown | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface ImageFormats {
  thumbnail: ImageFormat;
  medium: ImageFormat;
  small: ImageFormat;
  large: ImageFormat;
}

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

export interface SuccessToolkit {
  id: number;
  title: string;
  items: ToolkitItem[];
}

export interface ToolkitItem {
  id: number;
  name: string;
}

export interface ICTA {
  id: number;
  title: string;
  description: string;
  feature_image: Banner[];
}

export interface Advantage {
  title: string;
  content: string;
  icon: IMedia;
  description:any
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

export interface Testimonial {
  id: number;
  documentId: string;
  comment: string;
  user_name: string;
  youtube_link: string;
  linkedin_link: string;
  user_category: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface EducationalQualification {
  degree: string;
  institution?: string;
  honors?: string;
}

export interface PracticalExpertise {
  title: string;
  description: string;
}

export interface Teacher {
  id: number;
  documentId: string;
  name: string;
  title?: string;
  about?: string;
  teaching_journey?: string;
  educational_qualifications?: EducationalQualification[];
  practical_expertise?: PracticalExpertise[];
  profile?: IMedia;
  linkedin_link?: string;
  is_featured?: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface TeacherProfile {
  id: number;
  title?: string;
  subtitle?: string;
  teacher?: Teacher;
  show_section?: boolean;
}

export interface FeaturedCourses {
  id: number;
  title?: string;
  courses?: Course[];
}

export interface Course {
  id: number;
  documentId: string;
  title: string;
  subtitle?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface RankHolders {
  id: number;
  title?: string;
  subtitle?: string;
  description?: string;
  students?: RankHolder[];
}

export interface RankHolder {
  id: number;
  fullName: string;
  rank: number;
  exam: string;
  description: string;
  image: IMedia;
  isFocused?: boolean;
}

export interface ReadyTake {
  id: number;
  title?: string;
  description?: string;
  buttons?: Button[];
}

export interface Button {
  id: number;
  text: string;
  link: string;
  type?: 'primary' | 'secondary';
}

export interface PyramidTier {
  id: number;
  tier_number: number;
  category: string;
  description: string;
  examples: string;
  income_growth: string;
  value_addition: string;
  color: string;
}

export interface MatrixRole {
  id: number;
  role_name: string;
  qualification: string;
  value_addition_level: string;
  ai_disruption_level: string;
  position_x: number;
  position_y: number;
  color: string;
}

export interface Pyramid {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  pyramid_tiers: PyramidTier[];
  matrix_roles: MatrixRole[];
}

// Footer interfaces
export interface FooterLink {
  id: number;
  label: string;
  href: string;
  text?: string;
}

export interface SocialLink {
  id: number;
  label: string;
  href: string;
  text?: string;
  icon?: IMedia;
}

export interface Newsletter {
  id: number;
  title?: string;
  description?: string;
  placeholder?: string;
  buttonText?: string;
  disclaimer?: string;
}

export interface Footer {
  id: number;
  newsletter?: Newsletter;
  quickLinks?: FooterLink[];
  legalLinks?: FooterLink[];
  socialLinks?: SocialLink[];
  copyright?: string;
  bottomLinks?: FooterLink[];
}

export interface LinkedInReview {
  id: number;
  documentId: string;
  name: string;
  current_role: string;
  content: string;
  linkedin_link?: string;
  photo?: IMedia | IMedia[]; // Can be single object or array
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}