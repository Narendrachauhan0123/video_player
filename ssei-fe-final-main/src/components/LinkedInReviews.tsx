"use client";

import { useState, useRef, useEffect } from "react";
import { LinkedInReview } from "interfaces/home";
import Image from "next/image";
import { API_ENDPOINTS } from "api/endpoints";

interface LinkedInReviewCardProps {
  review: LinkedInReview;
}

function LinkedInReviewCard({ review }: LinkedInReviewCardProps) {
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

  // Get image URL - Handle photo as single object or array
  const getImageUrl = () => {
    // Handle photo as array (most common case from Strapi)
    const photoData = Array.isArray(review.photo) 
      ? review.photo[0] 
      : review.photo;
    
    if (!photoData?.url) return null;
    
    // If URL already includes http/https, use as is (S3 URLs are already full URLs)
    if (photoData.url.startsWith('http')) {
      return photoData.url;
    }
    
    // Otherwise prepend the admin base URL for relative URLs
    return `${API_ENDPOINTS.adminImageBaseUrl}${photoData.url}`;
  };

  const imageUrl = getImageUrl();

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
          <div className="relative h-full flex flex-col p-5 sm:p-6 min-h-[400px] sm:min-h-[450px]">
            {/* Profile Picture Section */}
            <div className="flex justify-center mb-4 sm:mb-5">
              <div className="relative">
                {imageUrl && !imageError ? (
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ring-2 ring-gray-100">
                    <Image
                      src={imageUrl}
                      alt={review.name}
                      fill
                      className="object-cover"
                      onError={() => setImageError(true)}
                      sizes="(max-width: 768px) 80px, 96px"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-lg sm:text-xl ring-2 ring-gray-100">
                    {getInitials(review.name)}
                  </div>
                )}
                {/* LinkedIn Badge */}
                {review.linkedin_link && (
                  <a
                    href={review.linkedin_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute -bottom-1 -right-1 bg-[#0077B5] rounded p-1.5 hover:bg-[#006399] transition-colors"
                    aria-label={`View ${review.name}'s LinkedIn profile`}
                  >
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>

            {/* Name Section */}
            <div className="text-center mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary mb-1 sm:mb-2 leading-tight">
                {review.name}
              </h3>
              <div className="text-sm sm:text-base text-gray-600 font-medium">
                {review.current_role}
              </div>
            </div>

            {/* Description/Testimonial Section */}
            {review.content && (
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
                      {review.content}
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

interface LinkedInReviewsProps {
  reviews?: LinkedInReview[];
}

export default function LinkedInReviews({ reviews = [] }: LinkedInReviewsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserScrolling, setIsUserScrolling] = useState(false);
  const autoScrollIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const userScrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Duplicate the reviews array for seamless infinite scroll
  const duplicatedReviews = reviews.length > 0 ? [...reviews, ...reviews] : [];

  // Calculate card width including gap (responsive)
  const getScrollAmount = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 350 + 24;
      if (window.innerWidth >= 768) return 320 + 24;
      return 280 + 16;
    }
    return 280 + 16;
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      setIsUserScrolling(true);
      const scrollAmount = getScrollAmount();
      scrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
      if (userScrollTimeoutRef.current) {
        clearTimeout(userScrollTimeoutRef.current);
      }
      userScrollTimeoutRef.current = setTimeout(() => {
        setIsUserScrolling(false);
      }, 1000);
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      setIsUserScrolling(true);
      const scrollAmount = getScrollAmount();
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
      if (userScrollTimeoutRef.current) {
        clearTimeout(userScrollTimeoutRef.current);
      }
      userScrollTimeoutRef.current = setTimeout(() => {
        setIsUserScrolling(false);
      }, 1000);
    }
  };

  // Handle infinite scroll reset
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft: left, scrollWidth } = scrollContainerRef.current;
      if (left >= scrollWidth / 2) {
        scrollContainerRef.current.scrollLeft = left - scrollWidth / 2;
      }
      if (left <= 0) {
        scrollContainerRef.current.scrollLeft = scrollWidth / 2;
      }
    }
  };

  // Auto-scroll functionality
  useEffect(() => {
    if (scrollContainerRef.current && !isPaused && !isUserScrolling && duplicatedReviews.length > 0) {
      autoScrollIntervalRef.current = setInterval(() => {
        if (scrollContainerRef.current && !isPaused && !isUserScrolling) {
          scrollContainerRef.current.scrollBy({
            left: 1,
            behavior: 'auto'
          });
          handleScroll();
        }
      }, 30);
    }

    return () => {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
      }
      if (userScrollTimeoutRef.current) {
        clearTimeout(userScrollTimeoutRef.current);
      }
    };
  }, [isPaused, isUserScrolling, duplicatedReviews.length]);

  if (duplicatedReviews.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Hear from Our Students
          </h2>
          <p className="text-lg md:text-xl text-[#0B2A7A] font-semibold mb-4">
            LinkedIn Reviews
          </p>
          <p className="text-base md:text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            For decades, Sanjay Saraf Educational Institute has inspired generations of finance professionals. 
            A glimpse of how his guidance and mentorship continue to resonate with students, shaping their 
            journeys and fueling their success.
          </p>
        </div>

        {/* Scrolling Reviews */}
        <div className="relative w-full py-6 sm:py-8">
          {/* Navigation Buttons */}
          <button
            onClick={scrollLeft}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 sm:p-3 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 active:scale-95 border border-gray-200"
            aria-label="Scroll left"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={scrollRight}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 sm:p-3 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 active:scale-95 border border-gray-200"
            aria-label="Scroll right"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Scrolling container */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto overflow-y-hidden scrollbar-hide"
            onScroll={handleScroll}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            <div className="flex gap-4 md:gap-6">
              {duplicatedReviews.map((review, index) => (
                <div
                  key={`${review.documentId || review.id}-${index}`}
                  className="flex-shrink-0 w-[280px] md:w-[320px] lg:w-[350px]"
                >
                  <LinkedInReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
