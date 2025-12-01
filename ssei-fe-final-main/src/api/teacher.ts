import { adminApi } from "api"

export interface Teacher {
    id: number;
    documentId: string;
    name: string;
    about: string;
    title: string;
    profile: {
        id: number;
        documentId: string;
        name: string;
        alternativeText: string | null;
        caption: string | null;
        width: number;
        height: number;
        formats: any;
        hash: string;
        ext: string;
        mime: string;
        size: number;
        url: string;
        previewUrl: string | null;
        provider: string;
        provider_metadata: any;
        createdAt: string;
        updatedAt: string;
        publishedAt: string;
    } | null;
    linkedin_link: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export async function getTeachers(): Promise<Teacher[]> {
    try {
        const response = await adminApi.get<{data: Teacher[]}>('/teachers', {
            params: {
                'populate': '*',
                'sort': 'id:desc'  // Sort by ID in descending order (newest first)
            }
        });
        return response?.data?.data || [];
    } catch (error) {
        console.log(error, "Teachers API Error");
        return [];
    }
}