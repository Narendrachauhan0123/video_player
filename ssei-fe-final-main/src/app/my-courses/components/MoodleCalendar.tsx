/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import React, { useEffect, useState } from "react";
import { CalendarEvent, getCalendarEvents } from "api/exam";
import { useAuthStore } from "utils/auth";
import Loader from "app/components/loder";

interface MoodleCalendarProps {
  className?: string;
}

const MoodleCalendar: React.FC<MoodleCalendarProps> = ({ className = "" }) => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { token, siteInfo } = useAuthStore();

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

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getEventTypeColor = (eventType: string) => {
    switch (eventType) {
      case "due":
        return "bg-red-100 text-red-800 border-red-200";
      case "gradingdue":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "course":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "user":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const upcomingEvents = events
    .filter(event => event.timestart > Math.floor(Date.now() / 1000))
    .sort((a, b) => a.timestart - b.timestart)
    .slice(0, 10); // Show only next 10 events

  if (loading) {
    return (
      <div className={`bg-white rounded-lg p-6 shadow-sm ${className}`}>
        <h2 className="text-xl font-semibold mb-4 text-blue-900">
          Upcoming Events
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
          Upcoming Events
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

  return (
    <div className={`bg-white rounded-lg p-6 shadow-sm ${className}`}>
      <h2 className="text-xl font-semibold mb-4 text-blue-900">
        Upcoming Events
      </h2>
      
      {upcomingEvents.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No upcoming events found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">
                    {event.name}
                  </h3>
                  {event.course && (
                    <p className="text-sm text-gray-600 mb-2">
                      Course: {event.course.fullname}
                    </p>
                  )}
                  <p className="text-sm text-gray-500">
                    {formatDate(event.timestart)}
                  </p>
                  {event.description && (
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {event.description.replace(/<[^>]*>/g, "")}
                    </p>
                  )}
                </div>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full border ${getEventTypeColor(
                    event.eventtype
                  )}`}
                >
                  {event.eventtype}
                </span>
              </div>
              {event.url && (
                <div className="mt-3">
                  <a
                    href={event.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    View Details →
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      
      {events.length > 10 && (
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500">
            Showing next 10 events out of {events.length} total upcoming events
          </p>
        </div>
      )}
    </div>
  );
};

export default MoodleCalendar;
