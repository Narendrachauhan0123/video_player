"use client";

import { IMilestones } from "interfaces/home";
import React, { useEffect, useRef } from "react";

interface IProps {
  milestones: IMilestones | undefined;
}

export default function MilestonesSection({ milestones }: IProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || !milestones) return;

    let scrollPosition = 0;
    const scrollStep = 1; // speed
    const scrollDelay = 30; // interval for smoothness

    const totalWidth = scrollContainer.scrollWidth;

    const intervalId = setInterval(() => {
      if (!scrollContainer) return;

      scrollPosition += scrollStep;
      if (scrollPosition >= totalWidth / 2) {
        scrollPosition = 0;
      }

      scrollContainer.scrollTo({
        left: scrollPosition,
        behavior: "auto",
      });
    }, scrollDelay);

    return () => clearInterval(intervalId);
  }, [milestones]);

  if (!milestones) return null;

  return (
    <section className="w-full py-10 px-4 md:px-6 lg:px-8">
      <div className="w-full overflow-hidden">
        <div
          ref={scrollRef}
          className="flex flex-nowrap gap-6 md:gap-8 lg:gap-10 overflow-x-auto scroll-smooth pb-4"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {/* 🔁 Duplicate the items twice for infinite looping */}
          {[...Array(2)].map((_, index) => (
            <React.Fragment key={index}>
              {milestones.metrics.map((metric) => (
                <div
                  key={`${metric.id}-${index}`}
                  className="bg-[#F8FAFC] flex flex-col items-center justify-center shadow-lg rounded-lg flex-shrink-0 w-[180px] h-[120px] md:w-[200px] md:h-[130px] lg:w-[220px] lg:h-[140px]"
                >
                  <div className="text-left px-4">
                    <div className="text-2xl md:text-2xl lg:text-3xl font-[700] capitalize text-[#09256B] mb-1">
                      {metric.value}
                    </div>
                    <div className="text-sm md:text-sm lg:text-base text-[#0047FF] tracking-wide font-[600]">
                      {metric.label}
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Hide scrollbar for webkit browsers */}
      <style jsx>{`
        .flex::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
