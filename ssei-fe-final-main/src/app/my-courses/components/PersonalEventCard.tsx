"use client";
import React from "react";
import { PersonalEvent, getCategoryStyle } from "utils/studentPlanner";

interface PersonalEventCardProps {
  event: PersonalEvent;
  onToggleComplete: (eventId: string) => void;
  onEdit: (event: PersonalEvent) => void;
  onDelete: (eventId: string) => void;
}

const PersonalEventCard: React.FC<PersonalEventCardProps> = ({
  event,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const style = getCategoryStyle(event.category);

  return (
    <div
      className={`${style.bg} border ${style.border} rounded-lg p-3 ${
        event.completed ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggleComplete(event.id)}
          className="mt-0.5 flex-shrink-0"
        >
          <div
            className={`w-5 h-5 border-2 rounded flex items-center justify-center transition-all ${
              event.completed
                ? `${style.border} bg-white`
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            {event.completed && (
              <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </div>
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{style.icon}</span>
                <h4
                  className={`font-medium ${style.text} ${
                    event.completed ? "line-through" : ""
                  } truncate`}
                >
                  {event.title}
                </h4>
              </div>
              
              {event.time && (
                <p className="text-xs text-gray-600 mb-1">
                  🕐 {event.time}
                </p>
              )}
              
              {event.description && (
                <p className="text-sm text-gray-700 mt-1 line-clamp-2">
                  {event.description}
                </p>
              )}
              
              <div className="flex items-center gap-2 mt-2">
                <span className={`px-2 py-0.5 ${style.badge} ${style.text} text-xs font-medium rounded`}>
                  {style.label}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-1 flex-shrink-0">
              <button
                onClick={() => onEdit(event)}
                className="p-1.5 hover:bg-white rounded transition-colors"
                title="Edit"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
              <button
                onClick={() => {
                  if (confirm("Are you sure you want to delete this event?")) {
                    onDelete(event.id);
                  }
                }}
                className="p-1.5 hover:bg-white rounded transition-colors"
                title="Delete"
              >
                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalEventCard;

