
import { adminApi } from "./index";

export interface EnquiryData {
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  city: string;
  question: string;
  source?: string;
}

export interface EnquiryResponse {
  data: {
    id: number;
    attributes: EnquiryData & {
      status: 'new' | 'contacted' | 'resolved';
      createdAt: string;
      updatedAt: string;
    };
  };
  meta: {
    message: string;
  };
}

export const submitEnquiry = async (enquiryData: EnquiryData): Promise<EnquiryResponse> => {
  try {
    const response = await adminApi.post('/enquiries', {
      data: enquiryData
    });
    return response.data;
  } catch (error: any) {
    console.error('Error submitting enquiry:', error);
    throw new Error(error.response?.data?.error?.message || 'Failed to submit enquiry');
  }
};

/**
 * Get all enquiries (for admin use)
 */
export const getEnquiries = async () => {
  try {
    const response = await adminApi.get('/enquiries?sort=createdAt:desc');
    return response.data;
  } catch (error: any) {
    console.error('Error fetching enquiries:', error);
    throw new Error(error.response?.data?.error?.message || 'Failed to fetch enquiries');
  }
};