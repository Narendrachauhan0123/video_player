"use client";
import FeaturedCourses from "app/components/feature-course";
import { StockMarketCourse } from "data/stock-market-mock-data";

interface CoursesSectionProps {
  courses: StockMarketCourse[];
}

export default function StockMarketCourses({ courses }: CoursesSectionProps) {
  return (
    <FeaturedCourses
      showTabs={false}
      title="Explore Our Stock Market Courses"
      subtitle="Unlock your potential with our stock market programs."
      courses={courses}
    />
  );
}