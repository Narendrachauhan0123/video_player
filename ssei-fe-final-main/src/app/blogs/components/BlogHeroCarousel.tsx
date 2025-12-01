"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Blog } from '../../../interfaces/blog';

interface BlogHeroCarouselProps {
  blogs: Blog[];
}

export default function BlogHeroCarousel({ blogs }: BlogHeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const displayBlogs = blogs

  useEffect(() => {
    if (displayBlogs.length > 0) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % displayBlogs.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [displayBlogs.length]);

  // Don't render if no blogs to display
  if (displayBlogs.length === 0) return <></>;

  const goToSlide = (index: number) => {
    if (index !== currentSlide && !isTransitioning) {
      setIsTransitioning(true);
      setCurrentSlide(index);
      setTimeout(() => setIsTransitioning(false), 300);
    }
  };

  // const goToNext = () => {
  //   if (!isTransitioning) {
  //     setIsTransitioning(true);
  //     setCurrentSlide((prev) => (prev + 1) % displayBlogs.length);
  //     setTimeout(() => setIsTransitioning(false), 300);
  //   }
  // };

  // const goToPrevious = () => {
  //   if (!isTransitioning) {
  //     setIsTransitioning(true);
  //     setCurrentSlide((prev) => (prev - 1 + displayBlogs.length) % displayBlogs.length);
  //     setTimeout(() => setIsTransitioning(false), 300);
  //   }
  // };

  const currentBlog = displayBlogs[currentSlide];
  const blogTitle = currentBlog?.title || "Blog Title";


  return (
    <section className="relative bg-gray-50 py-8 md:py-16 max-md:hidden">
      <div className="container mx-auto px-4">
        {/* Page Title */}
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900 text-center mb-6 md:mb-8">Blogs</h1>

        {/* Hero Banner */}
        <div className="bg-[#EBF7FF] rounded-xl md:rounded-2xl  shadow-sm p-4 md:p-8 w-full mx-auto relative">
          {/* Navigation Arrows - Hidden on mobile */}
          {/* {displayBlogs.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="hidden cursor-pointer md:block absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
                aria-label="Previous slide"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={goToNext}
                className="hidden cursor-pointer md:block absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
                aria-label="Next slide"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )} */}

          {/* Main Banner */}
          <div
            className=" rounded-lg md:rounded-xl w-full relative overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
            onClick={() => window.location.href = `/blogs/${currentBlog?.slug}`}
          >
            {/* Blog Cover Image */}
            <div className="h-48 md:h-[500px] flex items-center justify-center">
              {currentBlog?.cover ? (
                <div className="w-full h-full overflow-hidden rounded-lg">
           <Image
  src={currentBlog?.cover?.url}
  alt={currentBlog?.cover?.alternativeText || currentBlog?.title || "Blog image"}
  fill
  className="w-full h-full object-contain rounded-lg"
/>

                </div>
              ) : (
                <div className="w-20 h-20 md:w-32 md:h-32 bg-gradient-to-b from-white to-gray-300 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 md:w-20 md:h-20 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2M21 9V7L15 1H5C3.89 1 3 1.89 3 3V21C3 22.11 3.89 23 5 23H19C20.11 23 21 22.11 21 21V9M19 9H14V4H5V21H19V9Z" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Blog Post Information */}
          <div className="mt-4 md:mt-6 text-left flex flex-col md:flex-row md:justify-between w-full gap-2 md:gap-4">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 line-clamp-2 md:line-clamp-none">
              {blogTitle}
            </h2>
            <p className="text-sm md:text-base text-gray-600 flex-shrink-0">
              {currentBlog?.publishedDate
                ? new Date(currentBlog?.publishedDate).toLocaleDateString('en-US', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                }) + ' | ' + new Date(currentBlog?.publishedDate).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: true
                })
                : "Date not available"
              }
            </p>
          </div>

          {/* Carousel Navigation Dots */}
          <div className="flex justify-center mt-4 md:mt-6 space-x-2">
            {displayBlogs.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 cursor-pointer md:w-3 md:h-3 rounded-full transition-colors duration-200 ${index === currentSlide ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}