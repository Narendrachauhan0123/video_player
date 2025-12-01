import { adminApi } from './index';
import { ImportantDatesResponse, ImportantDate } from '../interfaces/important-dates';

/**
 * Fetch all important dates from Strapi
 * Filters to only show published dates that are in the future or today
 */
export async function getImportantDates(): Promise<ImportantDate[]> {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayISO = today.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    
    const { data } = await adminApi.get<ImportantDatesResponse>('/important-dates', {
      params: {
        'filters[date][$gte]': todayISO,
        'sort': 'date:asc',
        'pagination[limit]': 100, // Get up to 100 important dates
      },
    });
    
    // Strapi v4 returns { data: [...], meta: {...} }
    return Array.isArray(data.data) ? data.data : [];
  } catch (error) {
    console.error('Error fetching important dates from Strapi:', error);
    return [];
  }
}

/**
 * Fetch all important dates (including past dates) - useful for admin or full calendar view
 */
export async function getAllImportantDates(): Promise<ImportantDate[]> {
  try {
    const { data } = await adminApi.get<ImportantDatesResponse>('/important-dates', {
      params: {
        'sort': 'date:asc',
        'pagination[limit]': 1000,
      },
    });
    
    // Strapi v4 returns { data: [...], meta: {...} }
    return Array.isArray(data.data) ? data.data : [];
  } catch (error) {
    console.error('Error fetching all important dates from Strapi:', error);
    return [];
  }
}

