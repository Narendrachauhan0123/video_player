import { adminApi } from "api";

export interface TeachingPedagogyContent {
  id: number;
  title: string;
  content: string;
}

export interface MediaFormat {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: Record<string, any>;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface TeachingPedagogyData {
  id: number;
  documentId: string;
  title: string;
  image?: MediaFormat;
  methodology?: TeachingPedagogyContent;
  real_world_application?: TeachingPedagogyContent;
  support_system?: TeachingPedagogyContent;
  career_outcomes?: TeachingPedagogyContent;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface TeachingPedagogyResponse {
  data: TeachingPedagogyData;
  meta: Record<string, any>;
}

export const getTeachingPedagogy = async (): Promise<TeachingPedagogyData | null> => {
  try {
    const params = {
      populate: '*',
    };

    const response = await adminApi.get<TeachingPedagogyResponse>('/teaching-pedagogy', { params });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching teaching pedagogy:', error);
    return null;
  }
};