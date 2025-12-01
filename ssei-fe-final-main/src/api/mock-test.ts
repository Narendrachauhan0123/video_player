import { adminApi } from "api";

export interface MockTest {
    id: number;
    documentId: string;
    title: string;
    description: string;
    price: number;
    is_free: boolean;
    test_count: number;
    course_type: 'CFA_LEVEL_1' | 'CFA_LEVEL_2' | 'CFA_LEVEL_3' | 'FRM_PART_1' | 'FRM_PART_2' | 'CA' | 'CA_FOUNDATION' | 'CA_INTERMEDIATE';
    level: string;
    category: string;
    thumbnail: {
        id: number;
        name: string;
        alternativeText: string;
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
    };
    difficulty?: 'Easy' | 'Medium' | 'Hard';
    duration_minutes?: number;
    total_questions?: number;
    is_featured?: boolean;
    badge_color?: 'blue' | 'green' | 'brown' | 'red';
    format?: string;
    marks_per_question?: number;
    time_limit?: string;
    negative_marking?: boolean;
    max_attempts?: number;
    bundle_description?: string;
    access_description?: string;
    tags?: string[];
    test_modules?: Array<{
        id: number;
        module_title: string;
        module_number: number;
        module_image: {
            id: number;
            name: string;
            alternativeText: string;
            width: number;
            height: number;
            formats: Record<string, any>;
            hash: string;
            ext: string;
            mime: string;
            size: number;
            url: string;
            provider: string;
            provider_metadata: Record<string, any>;
            createdAt: string;
            updatedAt: string;
        };
        is_live: boolean;
        is_locked: boolean;
    }>;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface MockTestsResponse {
    data: MockTest[];
    meta: {
        pagination: {
            page: number;
            pageSize: number;
            pageCount: number;
            total: number;
        };
    };
}

export async function getMockTests(page: number = 1, pageSize: number = 9, filters?: Record<string, unknown>) {
    try {
        const response = await adminApi.get<MockTestsResponse>('/mock-tests', {
            params: {
                'pagination[page]': page,
                'pagination[pageSize]': pageSize,
                'populate[thumbnail]': '*',
                ...filters
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching mock tests:', error);
        return {
            data: [],
            meta: {
                pagination: {
                    page: 1,
                    pageSize: 9,
                    pageCount: 0,
                    total: 0
                }
            }
        };
    }
}

export async function getMockTestById(documentId: string) {
    try {
        const response = await adminApi.get<{data: MockTest}>(`/mock-tests/${documentId}`, {
            params: {
                "populate": "*"
            }
        });
        
        return response?.data?.data;
    } catch (e) {
        console.log(e)
        return null;
    }
}

export async function getMockTestDetails(id: string) {
    try {
        const response = await adminApi.get<{data: MockTest}>(`/mock-tests-details/${id}`,{
            params: {
                'populate': '*'
            }
        });
        
        return response?.data?.data;
    } catch (error) {
        console.error('Error fetching mock test details:', error);
        return null;
    }
}