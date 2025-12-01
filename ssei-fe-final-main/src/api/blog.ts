import { adminApi } from "api";
import {BlogResponse, BlogFilters, Category, Author } from "../interfaces/blog";

export type { BlogFilters };

export async function getBlogs(filters: BlogFilters = {}) {
  try {
    const {
      category,
      author,
      featured,
      search,
      page = 1,
      pageSize = 10,
      sort = 'publishedDate:desc'
    } = filters;

    // Build query parameters
    const params: Record<string, any> = {
      'populate': '*',
      'pagination[page]': page,
      'pagination[pageSize]': pageSize,
      'sort': sort,
      'publicationState': 'live'
    };

    // Add filters
    const filterParams: string[] = [];
    
    if (category) {
      filterParams.push(`category[slug][$eq]=${category}`);
    }
    
    if (author) {
      filterParams.push(`author[slug][$eq]=${author}`);
    }
    
    if (featured !== undefined) {
      filterParams.push(`featured[$eq]=${featured}`);
    } else {
      // By default, exclude featured blogs to avoid showing same content as carousel
      filterParams.push(`featured[$eq]=false`);
    }
    
    if (search) {
      // Handle search with $or condition properly
      params['filters[$or][0][title][$containsi]'] = search;
      params['filters[$or][1][description][$containsi]'] = search;
    }

    // Add other filters to params
    filterParams.forEach((filter) => {
      const [key, value] = filter.split('=');
      params[`filters[${key}]`] = value;
    });

    const response = await adminApi.get<BlogResponse>('/blogs', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching blogs:', error);
    // Return fallback data with user preferences in mind [[memory:7181594]]
    return {
      data: [],
      meta: {
        pagination: {
          page: 1,
          pageSize: 10,
          pageCount: 0,
          total: 0
        }
      }
    };
  }
}

export async function getFeaturedBlogs(limit: number = 5) {
  try {
    const params = {
      'populate': '*',
      'filters[featured][$eq]': true,
      'pagination[pageSize]': limit,
      'sort': 'publishedDate:desc',
      'publicationState': 'live'
    };

    const response = await adminApi.get<BlogResponse>('/blogs', { params });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching featured blogs:', error);
    // Return fallback data structure [[memory:7181594]]
    return [];
  }
}

export async function getBlogBySlug(slug: string) {
  try {
    const params = {
      'populate': '*',
      'filters[slug][$eq]': slug,
      'publicationState': 'live'
    };

    const response = await adminApi.get<BlogResponse>('/blogs', { params });
    
    if (response.data.data.length > 0) {
      return response.data.data[0];
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching blog by slug:', error);
    return null;
  }
}

export async function getBlogCategories() {
  try {
    const params = {
      'pagination[pageSize]': 5,
      'sort': 'name:asc',
      'publicationState': 'live'
    };

    const response = await adminApi.get<{data: Category[]}>('/categories', { params });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching blog categories:', error);
    // Return fallback data structure [[memory:7181594]]
    return [
    ];
  }
}

export async function getBlogAuthors() {
  try {
    const params = {
      'populate': 'avatar',
      'pagination[pageSize]': 100,
      'sort': 'name:asc'
    };

    const response = await adminApi.get<{data: Author[]}>('/authors', { params });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching blog authors:', error);
    // Return fallback data structure [[memory:7181594]]
    return [
      { id: 1, documentId: '1', name: 'Sanjay Saraf', email: 'admin@ssei.in', createdAt: '', updatedAt: '', publishedAt: '' }
    ];
  }
}

export async function getRecentBlogs(limit: number = 3) {
  try {
    const params = {
      'populate': '*',
      'pagination[pageSize]': limit,
      'sort': 'publishedDate:desc',
      'publicationState': 'live'
    };

    const response = await adminApi.get<BlogResponse>('/blogs', { params });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching recent blogs:', error);
    // Return fallback data structure [[memory:7181594]]
    return [];
  }
}