export interface AwardsCeremony {
    id: number;
    ceremony_image: {
      id: number;
      url: string;
      alternativeText?: string;
      caption?: string;
    };
    caption: string;
  }
  
  export interface Achievement {
    id: number;
    title: string;
    description: string;
    icon: {
      id: number;
      url: string;
      alternativeText?: string;
      caption?: string;
    };
    background_color?: string;
    border_color?: string;
  }
  
  export interface MedalData {
    id: number;
    awards_ceremony: AwardsCeremony;
    achievements: Achievement[];
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
  }