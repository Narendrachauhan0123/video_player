"use client";
import CourseCard from "app/courses/components/course-card";
import Tabs from "./Tabs";
import { useState } from "react";
import { useRouter } from "next/navigation";
// import Image from "next/image";

// import { useState } from "react";

// const TABS = [
//   "CFA Program",
//   "FRM Certification",
//   "CA Course",
//   "Actuarial Science",
// ];



interface IProps {
  showTabs?: boolean;
  title?: string;
  subtitle?: string;
  courses?: any[];
}

export default function FeaturedCourses({ showTabs = true, title, subtitle, courses = [] }: IProps) {
  const [showAll,] = useState(false)
  const router = useRouter();
  if (!courses.length) return null;
console.log(courses, "courses");
  // Transform Strapi course data to match frontend expectations
  // const transformCourse = (course: any, index: number) => {
  //   console.log(course, "course");
  //   return ({
  //     course_id: course.course_id || "",
  //     id: course.id || index + 1,
  //     tag: course.tag || "",
  //     title: course.title || "",
  //     subtitle: course.subtitle || "",
  //     description: course.description || "",
  //     students: course.students || 0,
  //     price: course.price || 0,
  //     images: course.image?.url || course.images?.[0]?.url || "",
  //     level: course.level || "",
  //     time: course.time || ""
  //   });
  // }

  // const transformedCourses = courses.map(transformCourse);
  const visibleCourses = showAll ? courses : courses.slice(0, 3);
  const ALLOWED_CATEGORIES = ["CFA","FRM","CA","Stock Market"];


  const filteredCategories = ALLOWED_CATEGORIES.filter(category =>
    courses.some(course => course.categoryname?.toLowerCase() === category.toLowerCase())
  );
  
  const tabData = [
    {
      label: "All",
      content: (
        <>
          <div className="grid gap-3 md:gap-4 lg:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 mb-6 md:mb-8 lg:mb-10 px-2 md:px-0">
            {visibleCourses.map((course, idx) => (
              <CourseCard key={course.id} course={course} idx={`${idx}-${course.id}`} />
            ))}
          </div>
          {courses.length > 3 && (
            <div className="text-center w-full">
              <button
                onClick={() => router.push("/courses")}
                className="px-8 md:px-12 py-2 md:py-3 font-medium rounded-full text-[#09256B] border border-[#09256B] hover:bg-[#09256B] hover:text-white transition-colors text-sm md:text-base"
              >
                {showAll ? "Show Less" : "Show more"}
              </button>
            </div>
          )}
        </>
      ),
    },
    ...filteredCategories.map(category => ({
      label: category,
      content: (
        <div className="grid gap-3 md:gap-4 lg:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 mb-6 md:mb-8 lg:mb-10 px-2 md:px-0">
          {courses
            ?.filter(course => course.categoryname?.toLowerCase() === category.toLowerCase())
            .map((course, idx) => (
              <CourseCard key={course.id} course={course} idx={`${idx}-${course.id}`} />
            ))}
        </div>
      ),
    })),
  ];
  

  return (
    <section className="bg-white py-8 md:py-12 lg:py-20 px-4 md:px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        {title && (
          <div className="mb-6 md:mb-8 lg:mb-12">
            <h2 className="text-xl md:text-2xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-3 md:mb-4 px-2 max-md:text-2xl">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs md:text-sm lg:text-base text-[#222222] font-semibold px-2">{subtitle}</p>
            )}
          </div>
        )}
        <Tabs showtabs={showTabs} tabs={tabData} isCourseSection={true} />
      </div>
    </section>
  );
}