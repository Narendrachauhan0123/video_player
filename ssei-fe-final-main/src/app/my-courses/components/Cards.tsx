/* eslint-disable @next/next/no-img-element */
// components/CourseCard.tsx
import { Course } from "api/exam";
import Link from "next/link";
import React from "react";

interface CourseCardProps {
  course: Course;
  token: string;
  // location: string;
  // schedule: string;
  // time1: string;
  // time2: string;
  // note: string;
  // image: string;
}

const formatDate = (d: number) => {
  const date = new Date(d * 1000);
  return `${date.getDate().toString().padStart(2, "0")}-${(date.getMonth() + 1)
    .toString()
    .padStart(2, "0")}-${date.getFullYear()}`;
};

const CourseCard: React.FC<CourseCardProps> = ({
  course,
  token,
  // title,
  // location,
  // schedule,
  // time1,
  // time2,
  // note,
  // image,
}) => {
  return (
    <Link href={`my-courses/${course.id}?title=${course.fullname}`}>
      <div className="max-w-sm flex flex-col h-full  md:mb-0 mb-4 rounded-lg shadow-lg overflow-hidden border border-[#CCCCCC]  bg-white">
        <img
          src={`${course?.overviewfiles?.[0]?.fileurl}?token=${token}`}
          alt="Course"
          className="w-full h-40 object-cover"
        />
        <div className="p-4">
          <h3 className="color-primary font-semibold text-md mb-4">
            {course.fullname}
          </h3>

          {/* <p className="text-sm mb-2">
          <strong className="color-primary">Location:</strong> <br />{location}
        </p>
        <p className="text-sm mb-2">
          <strong className="color-primary">Weekday Batch Schedule: </strong><br />
          {schedule}
        </p> */}
          <p className="text-sm mb-1">
            <strong className="color-primary">Start Date:</strong>{" "}
            {formatDate(course.startdate)}
            <br />
          </p>
          <p className="text-sm mb-1">
            <strong className="color-primary">End Date:</strong>{" "}
            {formatDate(course.enddate)}
            <br />
          </p>
          {/* <p className="text-sm">
          <strong className="text-blue-500">Note:</strong> {note}
        </p> */}
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
