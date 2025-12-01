// "use client";
import React from "react";
// import CourseTabs from "./component/CourseTab";
// import CourseContentSidebar, {
//   Section,
// } from "./component/CourseContentSidebar";
import DashboardHeader from "./component/DashbaordHeader";
import {  getCourseBy, getCourseContents } from "api/course";
// import { useParams, useSearchParams } from "next/navigation";
// import Module from "app/my-courses/[id]/component/modules";
// import { IModule } from "interfaces/course";
// import { useQueryString } from "utils/use-query";
import CourseContent from "./component/content";
interface IProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}
const EnrolledCourse = async ({params,searchParams}:IProps) => {
  const { id } = await params
  const {title} =  await searchParams
  const sections = await getCourseContents(+id!);
  const course = await getCourseBy('id',id!);
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <div>
        <DashboardHeader />
      </div>
      <div className="relative">
        <div className="video-heading">
          <h1 className="text-xl font-semibold m-0 p-4 pl-6">{title}</h1>
        </div>
        <CourseContent course = {course} sections={sections}/>
      </div>
    </div>
  );
};

export default EnrolledCourse;
