// Student Planner - Personal Events Management

export interface PersonalEvent {
  id: string;
  userId: number;
  title: string;
  description?: string;
  date: string; // ISO date string YYYY-MM-DD
  time?: string; // Optional time HH:MM
  category: 'study' | 'exam' | 'assignment' | 'reminder' | 'other';
  color?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePersonalEventInput {
  title: string;
  description?: string;
  date: string;
  time?: string;
  category: 'study' | 'exam' | 'assignment' | 'reminder' | 'other';
}

// Storage key for local storage
const STORAGE_KEY = 'student_planner_events';

/**
 * Get all personal events for a user
 */
export const getPersonalEvents = (userId: number): PersonalEvent[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const allEvents: PersonalEvent[] = JSON.parse(stored);
    return allEvents.filter(event => event.userId === userId);
  } catch (error) {
    console.error('Error reading personal events:', error);
    return [];
  }
};

/**
 * Get personal events for a specific date
 */
export const getPersonalEventsForDate = (userId: number, date: Date): PersonalEvent[] => {
  const dateString = date.toISOString().split('T')[0];
  const allEvents = getPersonalEvents(userId);
  return allEvents.filter(event => event.date === dateString);
};

/**
 * Create a new personal event
 */
export const createPersonalEvent = (
  userId: number,
  input: CreatePersonalEventInput
): PersonalEvent => {
  if (typeof window === 'undefined') throw new Error('Cannot access storage');
  
  const newEvent: PersonalEvent = {
    id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    userId,
    ...input,
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const allEvents: PersonalEvent[] = stored ? JSON.parse(stored) : [];
    allEvents.push(newEvent);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allEvents));
    return newEvent;
  } catch (error) {
    console.error('Error creating personal event:', error);
    throw error;
  }
};

/**
 * Update an existing personal event
 */
export const updatePersonalEvent = (
  userId: number,
  eventId: string,
  updates: Partial<CreatePersonalEventInput>
): PersonalEvent | null => {
  if (typeof window === 'undefined') throw new Error('Cannot access storage');
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    
    const allEvents: PersonalEvent[] = JSON.parse(stored);
    const eventIndex = allEvents.findIndex(
      event => event.id === eventId && event.userId === userId
    );
    
    if (eventIndex === -1) return null;
    
    allEvents[eventIndex] = {
      ...allEvents[eventIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allEvents));
    return allEvents[eventIndex];
  } catch (error) {
    console.error('Error updating personal event:', error);
    throw error;
  }
};

/**
 * Toggle event completion status
 */
export const toggleEventCompletion = (
  userId: number,
  eventId: string
): PersonalEvent | null => {
  if (typeof window === 'undefined') throw new Error('Cannot access storage');
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    
    const allEvents: PersonalEvent[] = JSON.parse(stored);
    const eventIndex = allEvents.findIndex(
      event => event.id === eventId && event.userId === userId
    );
    
    if (eventIndex === -1) return null;
    
    allEvents[eventIndex].completed = !allEvents[eventIndex].completed;
    allEvents[eventIndex].updatedAt = new Date().toISOString();
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allEvents));
    return allEvents[eventIndex];
  } catch (error) {
    console.error('Error toggling event completion:', error);
    throw error;
  }
};

/**
 * Delete a personal event
 */
export const deletePersonalEvent = (userId: number, eventId: string): boolean => {
  if (typeof window === 'undefined') throw new Error('Cannot access storage');
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return false;
    
    const allEvents: PersonalEvent[] = JSON.parse(stored);
    const filteredEvents = allEvents.filter(
      event => !(event.id === eventId && event.userId === userId)
    );
    
    if (filteredEvents.length === allEvents.length) return false;
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredEvents));
    return true;
  } catch (error) {
    console.error('Error deleting personal event:', error);
    throw error;
  }
};

/**
 * Get category color and icon
 */
export const getCategoryStyle = (category: PersonalEvent['category']) => {
  const styles = {
    study: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      badge: 'bg-blue-100',
      icon: '📚',
      label: 'Study',
    },
    exam: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      badge: 'bg-red-100',
      icon: '📝',
      label: 'Exam',
    },
    assignment: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
      badge: 'bg-yellow-100',
      icon: '📋',
      label: 'Assignment',
    },
    reminder: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-800',
      badge: 'bg-purple-100',
      icon: '🔔',
      label: 'Reminder',
    },
    other: {
      bg: 'bg-gray-50',
      border: 'border-gray-200',
      text: 'text-gray-800',
      badge: 'bg-gray-100',
      icon: '📌',
      label: 'Other',
    },
  };
  
  return styles[category];
};

