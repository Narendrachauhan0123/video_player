"use client";
import React, { useEffect, useRef } from "react";
import { WhyChooseFeature } from "../interface";

interface WhyChooseSSEIProps {
  features?: WhyChooseFeature[];
}


export default function WhyChooseSSEI({ features }: WhyChooseSSEIProps) {
  // Use Strapi data if available, otherwise fallback [[memory:7181594]]
  const displayFeatures = features || [];
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll functionality for mobile
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer || displayFeatures.length === 0) return;

    let scrollInterval: NodeJS.Timeout;
    let isUserScrolling = false;
    let userScrollTimeout: NodeJS.Timeout;

    const startAutoScroll = () => {
      scrollInterval = setInterval(() => {
        if (!isUserScrolling && scrollContainer) {
          const cardWidth = scrollContainer.children[0]?.clientWidth || 280;
          const gap = 16; // 1rem gap
          const scrollAmount = cardWidth + gap;
          
          // Check if we've reached the end
          if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth - 10) {
            // Reset to beginning
            scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            // Scroll to next card
            scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
          }
        }
      }, 3000); // Auto-scroll every 3 seconds
    };

    const handleUserScroll = () => {
      isUserScrolling = true;
      clearTimeout(userScrollTimeout);
      clearInterval(scrollInterval);
      
      // Resume auto-scroll after user stops scrolling for 2 seconds
      userScrollTimeout = setTimeout(() => {
        isUserScrolling = false;
        startAutoScroll();
      }, 2000);
    };

    // Only enable auto-scroll on mobile devices
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      startAutoScroll();
      scrollContainer.addEventListener('scroll', handleUserScroll);
      scrollContainer.addEventListener('touchstart', handleUserScroll);
    }

    return () => {
      clearInterval(scrollInterval);
      clearTimeout(userScrollTimeout);
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleUserScroll);
        scrollContainer.removeEventListener('touchstart', handleUserScroll);
      }
    };
  }, [displayFeatures.length]);

  return (
    <section className="bg-[#09256B] py-12 md:py-16 px-2 lg:px-10 xl:px-10">
      <div className="w-full mx-4">
        {/* Section Header */}
        <div className="text-left mb-8 md:mb-12 w-full">
          <h2 className="text-3xl md:text-3xl lg:text-[36px] font-semibold text-white mb-4 md:mb-6">
            Why Choose SSEI?
          </h2>
        </div>

        {/* Mobile: Horizontal Scrolling */}
        <div className="block md:hidden">
          <div 
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
            style={{
              scrollSnapType: 'x mandatory',
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {displayFeatures.map((feature) => (
              <div
                key={feature.id}
                className="flex-shrink-0 w-72 border-white border-1 rounded-xl p-4 text-white hover:bg-[#3b82f6] transition-colors duration-75"
                style={{ scrollSnapAlign: 'start' }}
              >
                {/* Feature Title */}
                <h3 className="text-xl font-bold mb-3 leading-tight">
                  {feature.title}
                </h3>

                {/* Feature Description */}
                <p className="text-sm text-white/90 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Grid Layout */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {displayFeatures.map((feature) => (
            <div
              key={feature.id}
              className="border-white border-1 rounded-xl md:rounded-2xl py-2 md:p-6 text-white hover:bg-[#3b82f6] transition-colors duration-75 group"
            >
              {/* Feature Title */}
              <h3 className="text-xl md:text-xl lg:text-2xl xl:text-2xl font-bold mb-2 md:mb-3 leading-tight">
                {feature.title}
              </h3>

              {/* Feature Description */}
              <p className="text-xs md:text-sm lg:text-base xl:text-base text-white/90 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Custom CSS for hiding scrollbar */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}