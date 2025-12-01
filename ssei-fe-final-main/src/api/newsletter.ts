
import { adminApi } from "./index";

export interface NewsletterSubscriptionData {
  email: string;
}

export interface NewsletterSubscriptionResponse {
  data: {
    id: number;
    attributes: NewsletterSubscriptionData & {
      createdAt: string;
      updatedAt: string;
    };
  };
  meta: {
    message: string;
  };
}

export const subscribeNewsletter = async (email: string): Promise<NewsletterSubscriptionResponse> => {
  try {
    const response = await adminApi.post('/newsletter-subscriptions', {
      data: { email }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error subscribing to newsletter:', error);
    throw new Error(error.response?.data?.error?.message || 'Failed to subscribe to newsletter');
  }
};

