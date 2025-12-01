'use client'
import { useState } from 'react';
import Image from 'next/image';

interface AirCardProps {
  fullName: string;
  exam: string;
  description: string;
  imageSrc: string;
  rank: number;
  isRankHolder: boolean;
}

export default function AirCard({ fullName, exam, description, imageSrc, rank, isRankHolder }: AirCardProps) {
  const [imageError, setImageError] = useState(false);

  // Get initials for avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <style jsx>{`
        .scrollable-description::-webkit-scrollbar {
          width: 6px;
        }
        .scrollable-description::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollable-description::-webkit-scrollbar-thumb {
          background-color: #d1d5db;
          border-radius: 3px;
        }
        .scrollable-description::-webkit-scrollbar-thumb:hover {
          background-color: #9ca3af;
        }
      `}</style>
      <div className="relative group cursor-pointer h-full">
        <div
          className="relative overflow-hidden rounded-xl sm:rounded-2xl transition-all duration-300 hover:scale-[1.02] sm:hover:scale-105 h-full bg-white"
          style={{
            boxShadow: '0px 4px 20px -5px rgba(0, 0, 0, 0.1), 0px 2px 10px -5px rgba(0, 0, 0, 0.08)'
          }}
        >
        {/* Card Content */}
        <div className="relative h-full flex flex-col p-5 sm:p-6 min-h-[400px] sm:min-h-[450px]">
          {/* Profile Picture Section */}
          <div className="flex justify-center mb-4 sm:mb-5">
            <div className="relative">
              {imageSrc && !imageError ? (
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ring-2 ring-gray-100">
                  <Image
                    src={imageSrc}
                    alt={fullName}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                    onError={() => setImageError(true)}
                    unoptimized
                  />
                </div>
              ) : (
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-lg sm:text-xl ring-2 ring-gray-100">
                  {getInitials(fullName)}
                </div>
              )}
            </div>
          </div>

          {/* Name Section */}
          <div className="text-center mb-3 sm:mb-4">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary mb-1 sm:mb-2 leading-tight">
              {fullName}
            </h3>
            <div className="text-sm sm:text-base text-gray-600 font-medium">
              {rank === 0 ? (
                exam || null
              ) : (
                <>
                  {isRankHolder ? `AIR ${rank}` : `${rank}%ile`}
                  {exam && (
                    <span className="text-gray-500">
                      {' · '}
                      {exam}
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Description/Testimonial Section */}
          {description && (
            <div className="flex-1 flex flex-col justify-start min-h-0">
              <div className="relative flex-1 min-h-0">
                {/* Blue accent line on the right */}
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-primary rounded-full"></div>
                
                {/* Scrollable content area */}
                <div 
                  className="pr-4 sm:pr-5 h-full overflow-y-auto scrollable-description"
                  style={{
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#d1d5db transparent'
                  }}
                >
                  <p className="text-sm sm:text-base text-gray-800 leading-relaxed text-left">
                    {description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
}