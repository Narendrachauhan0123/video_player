import { adminApi } from "./index";

export interface MediaFile {
  id: number;
  name: string;
  url: string;
  mime: string;
  size: number;
  width?: number;
  height?: number;
}

export interface Note {
  id: number;
    user_id: number;
    course_id: number;
    body: string;
    attachments?: MediaFile[];
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface Doubt {
  query: string;
  id: number;
  user_id: number;
  course_id: number;
  course_name?: string;
  lecture_id?: number;
  title?: string;
  body: string;
  status: 'pending' | 'answered' | 'closed' | 'open' | 'reopened';
  admin_reply?: string;
  attachments?: MediaFile[];
  admin_reply_attachments?: MediaFile[];
  replied_at?: string;
  replied_by?: any;
  parent_doubt?: number | Doubt;
  replies?: Doubt[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface NotesResponse {
  data: Note[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface DoubtsResponse {
  data: Doubt[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface CreateNoteRequest {
  data: {
    user_id: number;
    course_id: number;
    lecture_id:number
    body: string;
  };
}

export interface CreateDoubtRequest {
  data: {
    user_id: number;
    course_id: number;
    lecture_id?: number;
    title?: string;
    body: string; // Changed from 'query' to 'body' to match schema
    query?: string;
    status?: 'pending' | 'answered' | 'closed' | 'open' | 'reopened';
    parent_doubt?: number; // For threading - ID of parent doubt
  };
}

// File Upload function
export async function uploadFiles(files: File[]): Promise<MediaFile[]> {
  try {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });
    
    const response = await adminApi.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error uploading files:', error);
    throw error;
  }
}

// Function to get a specific note by ID with populated attachments
export async function getNoteById(noteId: number): Promise<Note> {
  try {
    const response = await adminApi.get(`/notes/${noteId}`, {
      params: {
        'populate': 'attachments'
      }
    });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching note:', error);
    throw error;
  }
}

// Notes API functions
export async function createNote(noteData: CreateNoteRequest, files?: File[]): Promise<Note> {
  try {
    let attachmentIds: number[] = [];
    
    // Upload files if provided
    if (files && files.length > 0) {
      const uploadedFiles = await uploadFiles(files);
      attachmentIds = uploadedFiles.map(f => f.id);
    }
    
    const response = await adminApi.post('/notes', {
      ...noteData,
      data: {
        ...noteData.data,
        attachments: attachmentIds
      }
    });
    
    // Return the created note from POST response
    return response.data.data;
  } catch (error) {
    console.error('Error creating note:', error);
    throw error;
  }
}

export async function getNotes(userId: number, courseId: number,lectureId:number): Promise<NotesResponse> {
  try {
    const response = await adminApi.get(`/notes?filters[user_id][$eq]=${userId}&filters[lecture_id][$eq]=${lectureId}&filters[course_id][$eq]=${courseId}&sort=createdAt:desc&populate=attachments`);
    return response.data;
  } catch (error) {
    console.error('Error fetching notes:', error);
    throw error;
  }
}

export async function deleteNote(noteId: number): Promise<void> {
  try {
    await adminApi.delete(`/notes/${noteId}`);
  } catch (error) {
    console.error('Error deleting note:', error);
    throw error;
  }
}

export async function updateNote(noteId: number, body: string, files?: File[]): Promise<Note> {
  try {
    let attachmentIds: number[] | undefined = undefined;
    
    // Upload files if provided
    if (files && files.length > 0) {
      const uploadedFiles = await uploadFiles(files);
      attachmentIds = uploadedFiles.map(f => f.id);
    }
    
    const updateData: any = { body };
    if (attachmentIds) {
      updateData.attachments = attachmentIds;
    }
    
    await adminApi.put(`/notes/${noteId}`, {
      data: updateData
    });
    
    // Fetch the updated note with populated relations
    return await getNoteById(noteId);
  } catch (error) {
    console.error('Error updating note:', error);
    throw error;
  }
}

// Doubts API functions
export async function createDoubt(doubtData: CreateDoubtRequest, files?: File[]): Promise<Doubt> {
  try {
    let attachmentIds: number[] = [];
    
    // Upload files if provided
    if (files && files.length > 0) {
      const uploadedFiles = await uploadFiles(files);
      attachmentIds = uploadedFiles.map(f => f.id);
    }
    
    const response = await adminApi.post('/doubts', {
      ...doubtData,
      data: {
        ...doubtData.data,
        attachments: attachmentIds
      }
    });
    
    // Return the created doubt from POST response
    return response.data.data;
  } catch (error) {
    console.error('Error creating doubt:', error);
    throw error;
  }
}

export async function getDoubts(userId: number, courseId: number,lectureId:number): Promise<DoubtsResponse> {
  try {
    const response = await adminApi.get(`/doubts`, {
      params: {
        'filters[user_id][$eq]': userId,
        'filters[lecture_id][$eq]': lectureId,
        'filters[course_id][$eq]': courseId,
        'filters[parent_doubt][$null]': true,
        'sort': 'createdAt:desc',
        'populate[0]': 'replied_by',
        'populate[1]': 'attachments',
        'populate[2]': 'admin_reply_attachments',
        'populate[3]': 'replies.attachments',
        'populate[4]': 'replies.admin_reply_attachments'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching doubts:', error);
    throw error;
  }
}

// Get all doubts for a user across all courses
export async function getAllUserDoubts(userId: number): Promise<DoubtsResponse> {
  try {
    const response = await adminApi.get(`/doubts`, {
      params: {
        'filters[user_id][$eq]': userId,
        'filters[parent_doubt][$null]': true,
        'sort': 'createdAt:desc',
        'populate[0]': 'replied_by',
        'populate[1]': 'attachments',
        'populate[2]': 'admin_reply_attachments',
        'populate[3]': 'replies.attachments',
        'populate[4]': 'replies.admin_reply_attachments'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching all user doubts:', error);
    throw error;
  }
}

export async function deleteDoubt(doubtId: number): Promise<void> {
  try {
    await adminApi.delete(`/doubts/${doubtId}`);
  } catch (error) {
    console.error('Error deleting doubt:', error);
    throw error;
  }
}

export async function updateDoubt(doubtId: number, body: string, files?: File[]): Promise<Doubt> {
  try {
    let attachmentIds: number[] | undefined = undefined;
    
    // Upload files if provided
    if (files && files.length > 0) {
      const uploadedFiles = await uploadFiles(files);
      attachmentIds = uploadedFiles.map(f => f.id);
    }
    
    const updateData: any = { 
      body,
      query: body // Update both body and query for consistency
    };
    if (attachmentIds) {
      updateData.attachments = attachmentIds;
    }
    
    await adminApi.put(`/doubts/${doubtId}`, {
      data: updateData
    });
    
    // Fetch the updated doubt with populated relations
    return await getDoubtById(doubtId);
  } catch (error) {
    console.error('Error updating doubt:', error);
    throw error;
  }
}

// New function to add admin reply to a doubt
export async function addAdminReply(doubtId: number, reply: string): Promise<Doubt> {
  try {
    const response = await adminApi.post(`/doubts/${doubtId}/reply`, {
      reply
    });
    return response.data.data;
  } catch (error) {
    console.error('Error adding admin reply:', error);
    throw error;
  }
}

// Function to get a specific doubt by ID with populated admin reply
export async function getDoubtById(doubtId: number): Promise<Doubt> {
  try {
    console.log('Getting doubt by ID:', doubtId);
    const response = await adminApi.get(`/doubts/${doubtId}`, {
      params: {
        'populate[0]': 'replied_by',
        'populate[1]': 'attachments',
        'populate[2]': 'admin_reply_attachments',
        'populate[3]': 'replies.attachments',
        'populate[4]': 'replies.admin_reply_attachments'
      }
    });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching doubt:', error);
    throw error;
  }
}

// Function to create a reply to a doubt (thread)
export async function createDoubtReply(parentDoubtId: number, replyData: CreateDoubtRequest, files?: File[]): Promise<Doubt> {
  try {
    let attachmentIds: number[] = [];
    
    // Upload files if provided
    if (files && files.length > 0) {
      const uploadedFiles = await uploadFiles(files);
      attachmentIds = uploadedFiles.map(f => f.id);
    }
    
    const response = await adminApi.post('/doubts', {
      ...replyData,
      data: {
        ...replyData.data,
        parent_doubt: parentDoubtId,
        status: 'pending',
        attachments: attachmentIds
      }
    });
    
    // Fetch the created reply with populated relations
    const replyId = response.data.data.id;
    return await getDoubtById(replyId);
  } catch (error) {
    console.error('Error creating doubt reply:', error);
    throw error;
  }
}
