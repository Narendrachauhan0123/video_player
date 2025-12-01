// Main Component
'use client'

import { useMemo, useCallback, useRef, useState, useEffect } from "react";
import Tabs from "./Tabs";
import AirCard from "./airCard";

interface OurRanksProps {
  showtabs?: boolean;
  tag?: string;
  title?: string;
  description?: string;
  subtitle?: string;
  students?: any[];
  isLoading?: boolean;
}
const HorizontalRotatingCards = ({ students, transformStudent }: { students: any[], transformStudent: any }) => {
  const totalCards = students.length;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserScrolling, setIsUserScrolling] = useState(false);
  const autoScrollIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const userScrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Duplicate the students array for seamless infinite scroll
  const duplicatedStudents = totalCards > 0 ? [...students, ...students] : [];

  // Calculate card width including gap (responsive)
  const getScrollAmount = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 350 + 24; // lg: 350px + 24px gap
      if (window.innerWidth >= 768) return 320 + 24; // md: 320px + 24px gap
      return 280 + 16; // base: 280px + 16px gap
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
      // Reset user scrolling flag after scroll completes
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
      // Reset user scrolling flag after scroll completes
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
      // Reset to beginning when scrolled halfway (since we duplicated the content)
      if (left >= scrollWidth / 2) {
        scrollContainerRef.current.scrollLeft = left - scrollWidth / 2;
      }
      // Reset to end when scrolled to beginning from the duplicated section
      if (left <= 0) {
        scrollContainerRef.current.scrollLeft = scrollWidth / 2;
      }
    }
  };

  // Auto-scroll functionality
  useEffect(() => {
    if (scrollContainerRef.current && !isPaused && !isUserScrolling) {
      autoScrollIntervalRef.current = setInterval(() => {
        if (scrollContainerRef.current && !isPaused && !isUserScrolling) {
          scrollContainerRef.current.scrollBy({
            left: 1,
            behavior: 'auto'
          });
          handleScroll();
        }
      }, 30); // Smooth auto-scroll
    }

    return () => {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
      }
      if (userScrollTimeoutRef.current) {
        clearTimeout(userScrollTimeoutRef.current);
      }
    };
  }, [isPaused, isUserScrolling]);

  if (totalCards === 0) return null;

  return (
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
          {duplicatedStudents.map((student, index) => (
            <div
              key={`${student.user_name || student.fullName}-${index}`}
              className="flex-shrink-0 w-[280px] md:w-[320px] lg:w-[350px]"
            >
              <AirCard {...transformStudent(student)} />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};
export default function OurRanks({
  showtabs = true,
  tag,
  title,
  description,
  subtitle,
  students = [],
  isLoading = false,
}: OurRanksProps) {
  const displayStudents = students;
  const displayTitle = title || "Inspiring stories";
  const displaySubtitle =
    subtitle || "Shake-off all limiting believes and embark on the journey to absolute excellence.";
  const displayDescription =
    description ||
    "Meet our outstanding students who have achieved top ranks in their respective examinations through dedication and our comprehensive training programs.";

  // Transform Strapi student data to match AirCard expectations
  const transformStudent = (student: any) => ({
    imageSrc: student.profile?.url || student.image?.url || "",
    fullName: student.user_name || student.fullName || "",
    rank: student.rank || 0,
    exam: student.exam || "",
    description: student.comment || student.description || "",
    isFocused: student.is_focused || student.isFocused || false,
    score: student.score || student.marks || "",
    isRankHolder: student.is_rank_holder || false,
  });

  // Function to shuffle array randomly
  const shuffleArray = (array: any) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Filter students by category
  const getStudentsByCategory = useCallback(
    (category: any) => {
      const filtered =
        displayStudents?.filter(
          (student) =>
            student.user_category === category ||
            student.exam?.toUpperCase().includes(category.toUpperCase())
        ) || [];

      if (filtered.length === 0) {
        return [];
      }

      return shuffleArray(filtered);
    },
    [displayStudents]
  );

  // Memoize shuffled students
  const shuffledAllStudents = useMemo(
    () => shuffleArray(tag ? getStudentsByCategory(tag) : displayStudents || []),
    [displayStudents, getStudentsByCategory, tag]
  );

  // Enhanced Horizontal Auto-Rotating Cards Component


  const HeaderContent = () => (
    <div className="mb-6 md:mb-8 text-center w-full px-4">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 break-words">
        {displayTitle}
      </h2>
      <p className="text-gray-600 text-base sm:text-lg md:text-xl mb-4 font-medium break-words max-w-4xl mx-auto">
        {displaySubtitle}
      </p>
      {description && (
        <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-4xl mx-auto leading-relaxed break-words">
          {displayDescription}
        </p>
      )}
    </div>
  );

  const tabData = [
    {
      label: "CFA",
      content: (
        <div className="w-full overflow-hidden">
          <HeaderContent />
          <HorizontalRotatingCards students={getStudentsByCategory("CFA")} transformStudent={transformStudent} />
        </div>
      ),
    },
    {
      label: "CA",
      content: (
        <div className="w-full overflow-hidden">
          <HeaderContent />
          <HorizontalRotatingCards students={getStudentsByCategory("CA")} transformStudent={transformStudent} />
        </div>
      ),
    },
    {
      label: "FRM",
      content: (
        <div className="w-full overflow-hidden">
          <HeaderContent />
          <HorizontalRotatingCards students={getStudentsByCategory("FRM")} transformStudent={transformStudent} />
        </div>
      ),
    },
  ];

  // Mock data for demo
  const mockStudents = [
    {
      user_name: "Priya Sharma",
      rank: 1,
      exam: "CFA Level 1",
      comment: "Dedication and consistent practice led me to achieve my dream rank.",
      profile: { url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" },
      is_rank_holder: true,
    },
    {
      user_name: "Rahul Verma",
      rank: 95,
      exam: "CA Final",
      comment: "The comprehensive training program was instrumental in my success.",
      profile: { url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
      is_rank_holder: false,
    },
    {
      user_name: "Ananya Desai",
      rank: 3,
      exam: "FRM Part 1",
      comment: "Expert guidance and rigorous preparation made all the difference.",
      profile: { url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400" },
      is_rank_holder: true,
    },
  ];

  const finalStudents = students.length > 0 ? shuffledAllStudents : mockStudents;

  if (isLoading) {
    return (
      <section className="py-8 sm:py-12 lg:py-16 px-4 md:px-6 w-full overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-pulse">
            <div className="h-6 sm:h-8 bg-gray-300 rounded w-48 sm:w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-32 sm:w-48 mx-auto mb-6"></div>
            <div className="h-3 bg-gray-300 rounded w-64 sm:w-96 mx-auto mb-8"></div>
            <div className="flex justify-center space-x-2 sm:space-x-4 mb-8 flex-wrap gap-2">
              <div className="h-10 bg-gray-300 rounded w-16 sm:w-20"></div>
              <div className="h-10 bg-gray-300 rounded w-16 sm:w-20"></div>
              <div className="h-10 bg-gray-300 rounded w-16 sm:w-20"></div>
            </div>
            <div className="flex justify-center gap-4 overflow-hidden">
              <div className="bg-gray-300 rounded-lg h-80 sm:h-96 w-64 sm:w-80"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 sm:py-10 lg:py-16 px-4 md:px-6 w-full overflow-hidden bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto text-center flex justify-center items-center flex-col w-full">
        {tag && (
          <div className="bg-[#0047FF] my-2 rounded-xl w-auto max-w-full shadow-lg">
            <h3 className="px-6 sm:px-8 md:px-15 py-2 sm:py-3 text-white text-sm sm:text-base md:text-lg font-semibold break-words">
              {tag}
            </h3>
          </div>
        )}

        {!showtabs ? (
          <div className="w-full overflow-hidden">
            <HeaderContent />
            <HorizontalRotatingCards students={finalStudents} transformStudent={transformStudent} />
          </div>
        ) : (
          <div className="w-full overflow-hidden">
            <Tabs showtabs={showtabs} tabs={tabData} useMobileTabs={true} />
          </div>
        )}
      </div>
    </section>
  );
}