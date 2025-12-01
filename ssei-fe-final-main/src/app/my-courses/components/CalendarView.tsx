/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import React, { useEffect, useState } from "react";
import { CalendarEvent, Course, getCalendarEvents } from "api/exam";
import { useAuthStore } from "utils/auth";
import Loader from "app/components/loder";
import PlannerEventModal from "./PlannerEventModal";
import PersonalEventCard from "./PersonalEventCard";
import {
  PersonalEvent,
  CreatePersonalEventInput,
  getPersonalEvents,
  getPersonalEventsForDate,
  createPersonalEvent,
  updatePersonalEvent,
  deletePersonalEvent,
  toggleEventCompletion,
  getCategoryStyle,
} from "utils/studentPlanner";
import { getImportantDates } from "api/important-dates";
import { ImportantDate } from "interfaces/important-dates";

interface CalendarViewProps {
  className?: string;
  courses?: Course[];
}


interface CourseEvent {
  id: string;
  courseName: string;
  date: Date;
  type: "start" | "end";
  course: Course;
}

const CalendarView: React.FC<CalendarViewProps> = ({ className = "", courses = [] }) => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const { token, siteInfo } = useAuthStore();
  const [,setCourseEvents] = useState<CourseEvent[]>([]);
  
  // Personal planner states
  const [personalEvents, setPersonalEvents] = useState<PersonalEvent[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [editingEvent, setEditingEvent] = useState<PersonalEvent | null>(null);
  const [showPlannerSidebar, setShowPlannerSidebar] = useState(false);
  
  // Important dates from Strapi
  const [importantDates, setImportantDates] = useState<ImportantDate[]>([]);

  const fetchCalendarEvents = async () => {
    if (!token || !siteInfo?.userid) return;
    
    try {
      setLoading(true);
      setError(null);
      const calendarEvents = await getCalendarEvents(token, siteInfo.userid);
      setEvents(calendarEvents);
    } catch (err) {
      console.error("Failed to fetch calendar events:", err);
      setError("Failed to load calendar events. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCalendarEvents();
  }, [token, siteInfo]);

  // Fetch important dates from Strapi
  useEffect(() => {
    const fetchImportantDates = async () => {
      try {
        const dates = await getImportantDates();
        setImportantDates(dates);
      } catch (error) {
        console.error("Failed to fetch important dates:", error);
      }
    };
    fetchImportantDates();
  }, []);

  useEffect(() => {
    // Convert course start and end dates to calendar events
    const newCourseEvents: CourseEvent[] = [];
    
    courses.forEach((course) => {
      if (course.startdate && course.startdate > 0) {
        newCourseEvents.push({
          id: `course-start-${course.id}`,
          courseName: course.fullname || course.shortname,
          date: new Date(course.startdate * 1000),
          type: "start",
          course: course,
        });
      }
      
      if (course.enddate && course.enddate > 0) {
        newCourseEvents.push({
          id: `course-end-${course.id}`,
          courseName: course.fullname || course.shortname,
          date: new Date(course.enddate * 1000),
          type: "end",
          course: course,
        });
      }
    });
    
    setCourseEvents(newCourseEvents);
  }, [courses]);

  // Load personal events
  useEffect(() => {
    if (!siteInfo?.userid) return;
    loadPersonalEvents();
  }, [siteInfo]);

  const loadPersonalEvents = () => {
    if (!siteInfo?.userid) return;
    const events = getPersonalEvents(siteInfo.userid);
    setPersonalEvents(events);
  };

  // Personal event handlers
  const handleAddEvent = (date: Date) => {
    setSelectedDate(date);
    setEditingEvent(null);
    setIsModalOpen(true);
  };

  const handleEditEvent = (event: PersonalEvent) => {
    setEditingEvent(event);
    setSelectedDate(new Date(event.date));
    setIsModalOpen(true);
  };

  const handleSaveEvent = (input: CreatePersonalEventInput) => {
    if (!siteInfo?.userid) return;

    try {
      if (editingEvent) {
        updatePersonalEvent(siteInfo.userid, editingEvent.id, input);
      } else {
        createPersonalEvent(siteInfo.userid, input);
      }
      loadPersonalEvents();
    } catch (error) {
      console.error("Error saving event:", error);
    }
  };

  const handleToggleComplete = (eventId: string) => {
    if (!siteInfo?.userid) return;
    toggleEventCompletion(siteInfo.userid, eventId);
    loadPersonalEvents();
  };

  const handleDeleteEvent = (eventId: string) => {
    if (!siteInfo?.userid) return;
    deletePersonalEvent(siteInfo.userid, eventId);
    loadPersonalEvents();
  };

  const getPersonalEventsForDay = (date: Date): PersonalEvent[] => {
    if (!siteInfo?.userid) return [];
    return getPersonalEventsForDate(siteInfo.userid, date);
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === "prev") {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getEventsForDate = (date: Date) => {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    return events.filter(event => {
      const eventDate = new Date(event.timestart * 1000);
      return eventDate >= startOfDay && eventDate <= endOfDay;
    });
  };

  const getImportantDatesForDate = (date: Date): ImportantDate[] => {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    return importantDates.filter(importantDate => {
      const eventDate = new Date(importantDate.date);
      return eventDate >= startOfDay && eventDate <= endOfDay;
    });
  };

  const getImportantDateStyle = (type: ImportantDate['type']) => {
    switch (type) {
      case 'cfa-exam':
        return {
          bg: 'bg-orange-100',
          border: 'border-orange-300',
          text: 'text-orange-800',
          icon: '📝',
          label: 'CFA Exam'
        };
      case 'scholarship':
        return {
          bg: 'bg-yellow-100',
          border: 'border-yellow-300',
          text: 'text-yellow-800',
          icon: '🎓',
          label: 'Scholarship'
        };
      case 'deadline':
        return {
          bg: 'bg-red-100',
          border: 'border-red-300',
          text: 'text-red-800',
          icon: '⏰',
          label: 'Deadline'
        };
      case 'event':
        return {
          bg: 'bg-blue-100',
          border: 'border-blue-300',
          text: 'text-blue-800',
          icon: '📅',
          label: 'Event'
        };
      default:
        return {
          bg: 'bg-gray-100',
          border: 'border-gray-300',
          text: 'text-gray-800',
          icon: '📌',
          label: 'Important'
        };
    }
  };


  const getActiveCoursesForDate = (date: Date) => {
    
    return courses.filter(course => {
      const startTimestamp = course.startdate * 1000;
      const endTimestamp = course.enddate * 1000;
      
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      
      return startTimestamp <= endOfDay.getTime() && endTimestamp >= startOfDay.getTime();
    });
  };

  const isCourseBoundary = (date: Date, course: Course, type: 'start' | 'end') => {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    if (type === 'start') {
      const courseStart = new Date(course.startdate * 1000);
      return courseStart >= startOfDay && courseStart <= endOfDay;
    } else {
      const courseEnd = new Date(course.enddate * 1000);
      return courseEnd >= startOfDay && courseEnd <= endOfDay;
    }
  };

  // const formatDate = (timestamp: number) => {
  //   return new Date(timestamp * 1000);
  // };

  const getStatusBadge = (event: CalendarEvent) => {
    const now = Math.floor(Date.now() / 1000);
    const isPast = event.timestart < now;
    
    if (isPast) {
      return <span className="px-1 md:px-2 py-0.5 md:py-1 text-[10px] md:text-xs font-medium rounded-full bg-pink-100 text-pink-800">Done</span>;
    } else {
      return <span className="px-1 md:px-2 py-0.5 md:py-1 text-[10px] md:text-xs font-medium rounded-full bg-green-100 text-green-800">Upcoming</span>;
    }
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Color palette for different courses
  const courseColors = [
    { bg: "bg-blue-100", border: "border-blue-300", text: "text-blue-800", dark: "bg-blue-200" },
    { bg: "bg-purple-100", border: "border-purple-300", text: "text-purple-800", dark: "bg-purple-200" },
    { bg: "bg-pink-100", border: "border-pink-300", text: "text-pink-800", dark: "bg-pink-200" },
    { bg: "bg-indigo-100", border: "border-indigo-300", text: "text-indigo-800", dark: "bg-indigo-200" },
    { bg: "bg-teal-100", border: "border-teal-300", text: "text-teal-800", dark: "bg-teal-200" },
    { bg: "bg-cyan-100", border: "border-cyan-300", text: "text-cyan-800", dark: "bg-cyan-200" },
  ];

  const getCourseColor = (courseId: number) => {
    return courseColors[courseId % courseColors.length];
  };

  if (loading) {
    return (
      <div className={`bg-white rounded-lg p-6 shadow-sm ${className}`}>
        <h2 className="text-xl font-semibold mb-4 text-blue-900">
          Scheduled Classes
        </h2>
        <div className="flex justify-center items-center py-8">
          <Loader />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`bg-white rounded-lg p-6 shadow-sm ${className}`}>
        <h2 className="text-xl font-semibold mb-4 text-blue-900">
          Scheduled Classes
        </h2>
        <div className="text-center py-8">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchCalendarEvents}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const days = getDaysInMonth(currentDate);

  return (
    <div className={`bg-white rounded-lg p-3 md:p-6 shadow-sm ${className}`}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6 gap-3">
        <h2 className="text-lg md:text-xl font-semibold text-blue-900">
        Study planner
        </h2>
        
        {/* Action Buttons */}
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={() => setShowPlannerSidebar(!showPlannerSidebar)}
            className="px-3 md:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 text-sm md:text-base flex-1 sm:flex-initial"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="hidden sm:inline">{showPlannerSidebar ? "Hide" : "Show"} My Events</span>
            <span className="sm:hidden">Events</span>
          </button>
          
          {/* View Mode Toggle */}
          {/* <div className="flex space-x-2">
            {(["month", "week", "day"] as ViewMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1 text-sm font-medium rounded ${
                  viewMode === mode
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div> */}
        </div>
      </div>

      {/* Legend */}
      {/* <div className="mb-4 p-3 bg-gray-50 rounded-lg">
        <div className="flex flex-wrap gap-4 text-xs items-center">
          <div className="flex items-center gap-2">
            <div className="w-12 h-3 bg-blue-200 border border-blue-300 rounded"></div>
            <span className="text-gray-700 font-medium">Course Duration Timeline</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 rounded bg-green-100 text-green-800 font-medium text-xs">Start</span>
            <span className="text-gray-600">Start Date</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 rounded bg-red-100 text-red-800 font-medium text-xs">End</span>
            <span className="text-gray-600">End Date</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 rounded-full bg-green-100 text-green-800 font-medium">Upcoming</span>
            <span className="text-gray-600">Classes</span>
          </div>
        </div>
      </div> */}

      {/* Calendar Header */}
      <div className="flex justify-between items-center mb-3 md:mb-4">
        <button
          onClick={() => navigateMonth("prev")}
          className="p-1.5 md:p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <h3 className="text-base md:text-lg font-semibold text-gray-900 text-center">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h3>
        
        <button
          onClick={() => navigateMonth("next")}
          className="p-1.5 md:p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
        {/* Calendar Grid */}
        <div className="flex-1 overflow-x-auto">
          {/* Day Names Header */}
          <div className="grid grid-cols-7 gap-0.5 md:gap-1 mb-1 md:mb-2 min-w-[350px]">
            {dayNames.map((day) => (
              <div key={day} className="p-1 md:p-2 text-center text-xs md:text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days Grid */}
          <div className="grid grid-cols-7 gap-0.5 md:gap-1 min-w-[350px]">
            {days.map((day, index) => {
              const dayEvents = day ? getEventsForDate(day) : [];
              const activeCourses = day ? getActiveCoursesForDate(day) : [];
              const personalEventsForDay = day ? getPersonalEventsForDay(day) : [];
              const importantDatesForDay = day ? getImportantDatesForDate(day) : [];
              const isToday = day && day.toDateString() === new Date().toDateString();
           
              
              return (
                <div
                  key={index}
                  className={`min-h-[80px] md:min-h-[120px] lg:min-h-[140px] p-1 md:p-2 border border-gray-200 relative cursor-pointer hover:bg-gray-50 transition-colors ${
                    day ? "bg-white" : "bg-gray-50"
                  } ${isToday ? "bg-blue-50 border-blue-300" : ""}`}
                  onClick={() => day && handleAddEvent(day)}
                >
                  {day && (
                    <>
                      {/* Date Number */}
                      <div className={`text-xs md:text-sm font-medium mb-0.5 md:mb-1 relative z-10 flex justify-between items-center ${isToday ? "text-blue-600" : "text-gray-900"}`}>
                        <span>{day.getDate()}</span>
                        {personalEventsForDay.length > 0 && (
                          <span className="text-[10px] md:text-xs bg-purple-100 text-purple-800 px-1 md:px-1.5 py-0.5 rounded-full font-medium">
                            {personalEventsForDay.length}
                          </span>
                        )}
                      </div>
                  
                  {/* Course Start/End Badges - Only show on boundary dates */}
                  <div className="space-y-0.5 md:space-y-1 mb-1 md:mb-2">
                    {activeCourses.slice(0, 2).map((course) => {
                      const isStart = isCourseBoundary(day, course, 'start');
                      const isEnd = isCourseBoundary(day, course, 'end');
                      
                      // Only show if it's a start or end date
                      if (!isStart && !isEnd) return null;
                      
                      const colors = getCourseColor(course.id);
                      
                      return (
                        <div key={course.id} className="relative">
                          <div 
                            className={`h-5 md:h-6 ${colors.dark} border ${colors.border} rounded flex items-center justify-center px-1 md:px-2`}
                          >
                            {/* Start Badge */}
                            {isStart && (
                              <div className="flex items-center gap-0.5 md:gap-1">
                                <span className="px-1 md:px-1.5 py-0.5 bg-green-100 text-green-800 text-[10px] md:text-xs font-medium rounded border border-green-300">
                                  Start
                                </span>
                                <span className={`text-[10px] md:text-xs font-medium ${colors.text} truncate`}>
                                  {course.shortname}
                                </span>
                              </div>
                            )}
                            
                            {/* End Badge */}
                            {isEnd && (
                              <div className="flex items-center gap-0.5 md:gap-1">
                                <span className="px-1 md:px-1.5 py-0.5 bg-red-100 text-red-800 text-[10px] md:text-xs font-medium rounded border border-red-300">
                                  End
                                </span>
                                <span className={`text-[10px] md:text-xs font-medium ${colors.text} truncate`}>
                                  {course.shortname}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    }).filter(Boolean)}
                    
                    {/* Show count of additional courses with start/end dates on this day */}
                    {activeCourses.slice(2).filter(course => 
                      isCourseBoundary(day, course, 'start') || isCourseBoundary(day, course, 'end')
                    ).length > 0 && (
                      <div className="text-[10px] md:text-xs text-gray-500 font-medium">
                        +{activeCourses.slice(2).filter(course => 
                          isCourseBoundary(day, course, 'start') || isCourseBoundary(day, course, 'end')
                        ).length} more
                      </div>
                    )}
                  </div>
                  
                  {/* Important Dates from Strapi - Show prominently */}
                  {importantDatesForDay.length > 0 && (
                    <div className="space-y-0.5 md:space-y-1 mb-1 md:mb-2">
                      {importantDatesForDay.map((importantDate) => {
                        const style = getImportantDateStyle(importantDate.type);
                        return (
                          <div
                            key={importantDate.id}
                            className={`text-[10px] md:text-xs ${style.bg} border ${style.border} rounded p-0.5 md:p-1 font-semibold`}
                            onClick={(e) => {
                              e.stopPropagation();
                              // You can add a tooltip or modal here to show description
                              if (importantDate.description) {
                                alert(`${importantDate.title}\n\n${importantDate.description}`);
                              }
                            }}
                            title={importantDate.description || importantDate.title}
                          >
                            <div className="flex items-center gap-0.5 md:gap-1">
                              <span className="text-xs md:text-sm">{style.icon}</span>
                              <span className={`font-semibold ${style.text} truncate flex-1`}>
                                {importantDate.title}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Personal Events - Show first one with icon */}
                  {personalEventsForDay.length > 0 && (
                    <div className="space-y-0.5 md:space-y-1 mb-0.5 md:mb-1">
                      {personalEventsForDay.slice(0, 1).map((pEvent) => {
                        const style = getCategoryStyle(pEvent.category);
                        return (
                          <div
                            key={pEvent.id}
                            className={`text-[10px] md:text-xs ${style.bg} border ${style.border} rounded p-0.5 md:p-1`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditEvent(pEvent);
                            }}
                          >
                            <div className="flex items-center gap-0.5 md:gap-1">
                              <span className="text-xs md:text-sm">{style.icon}</span>
                              <span className={`font-medium ${style.text} truncate flex-1`}>
                                {pEvent.title}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  
                  {/* Regular Calendar Events */}
                  <div className="space-y-0.5 md:space-y-1">
                    {dayEvents.slice(0, 1).map((event) => (
                      <div key={event.id} className="text-[10px] md:text-xs bg-white border border-gray-200 rounded p-0.5 md:p-1">
                        <div className="flex flex-wrap gap-0.5 md:gap-1 mb-0.5">
                          {getStatusBadge(event)}
                        </div>
                        <div className="font-medium text-gray-900 truncate text-[10px] md:text-xs">
                          {event.name}
                        </div>
                      </div>
                    ))}
                    
                    {(() => {
                      const additionalDayEvents = dayEvents.length > 1 ? dayEvents.length - 1 : 0;
                      const additionalPersonalEvents = personalEventsForDay.length > 1 ? personalEventsForDay.length - 1 : 0;
                      const totalMore = additionalDayEvents + additionalPersonalEvents;
                      
                      return totalMore > 0 ? (
                        <div className="text-[10px] md:text-xs text-gray-500">
                          +{totalMore} more
                        </div>
                      ) : null;
                    })()}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
    
    {/* Planner Sidebar */}
    {showPlannerSidebar && (
      <>
        {/* Mobile Overlay */}
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setShowPlannerSidebar(false)}
        />
        {/* Sidebar */}
        <div className="fixed lg:relative inset-y-0 right-0 lg:inset-auto w-full max-w-sm lg:w-80 lg:max-w-none bg-white border-l border-gray-200 pl-4 md:pl-6 pr-4 md:pr-6 pt-4 md:pt-6 pb-4 md:pb-6 z-50 lg:z-auto overflow-y-auto">
          <div className="lg:sticky lg:top-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base md:text-lg font-semibold text-gray-900">My Events</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleAddEvent(new Date())}
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  title="Add Event"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                <button
                  onClick={() => setShowPlannerSidebar(false)}
                  className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Close"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="space-y-3 max-h-[calc(100vh-120px)] lg:max-h-[600px] overflow-y-auto">
              {personalEvents.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p className="mb-2 text-sm md:text-base">No events yet</p>
                  <p className="text-xs md:text-sm">Click on a date or the + button to add your first event!</p>
                </div>
              ) : (
                <>
                  {personalEvents
                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                    .map((event) => (
                      <PersonalEventCard
                        key={event.id}
                        event={event}
                        onToggleComplete={handleToggleComplete}
                        onEdit={handleEditEvent}
                        onDelete={handleDeleteEvent}
                      />
                    ))}
                </>
              )}
            </div>
          </div>
        </div>
      </>
    )}
  </div>

      {/* Course Color Legend */}
      {courses.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <h4 className="text-xs md:text-sm font-semibold text-gray-700 mb-2">Your Courses:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {courses.map((course) => {
              const colors = getCourseColor(course.id);
              return (
                <div key={course.id} className="flex items-center gap-2">
                  <div className={`w-6 md:w-8 h-3 md:h-4 ${colors.dark} border ${colors.border} rounded flex-shrink-0`}></div>
                  <span className="text-xs text-gray-700 truncate">
                    {course.fullname || course.shortname}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Event Modal */}
      <PlannerEventModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingEvent(null);
        }}
        onSave={handleSaveEvent}
        selectedDate={selectedDate}
        editEvent={editingEvent}
      />
    </div>
  );
};

export default CalendarView;
