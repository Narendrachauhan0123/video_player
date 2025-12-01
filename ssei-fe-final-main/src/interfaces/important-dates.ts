export interface ImportantDate {
  id: number;
  title: string;
  date: string; // ISO date string
  description?: string;
  type: 'cfa-exam' | 'scholarship' | 'deadline' | 'event' | 'other';
  category?: string;
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ImportantDatesResponse {
  data: ImportantDate[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

