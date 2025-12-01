import { adminApi } from './index';
import { MedalData } from '../interfaces/medal';

export async function getMedalData(): Promise<MedalData | null> {
    try {
        const { data } = await adminApi.get<{ data: MedalData }>('/medal', {
            params: {
                populate: {
                    awards_ceremony: {
                        populate: {
                            ceremony_image: true
                        }
                    },
                    achievements: {
                        populate: {
                            icon: true
                        }
                    }
                }
            }
        });
        return data.data;
    } catch (error) {
        console.error('Error fetching medal data from Strapi:', error);
        console.log('Falling back to default medal data');
        return null;
    }
}