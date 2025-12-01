'use client'
import { Course } from "interfaces/course";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

// const CourseThumbnail = dynamic(() => import("../../components/CourseThumbnail"), { ssr: true });

interface IProps {
  // course: {
  //   id?: number;
  //   tag?: string
  //   image?: string;
  //   level?: string;
  //   description: string;
  //   students?: number;
  //   time?: string;
  //   images?: string;
  //   title?: string;
  //   subtitle?: string;
  //   course_id: number | string;
  //   price?: number;
  // };
  styleCompo?: { border?: string };
  idx: string
  course:Course
}
export default function CourseCard({ styleCompo = {}, course, idx }: IProps) {
  const hasBorder = styleCompo?.border !== "none";
  const router = useRouter();

  const handleClick = () => {
    const imageUrl = course?.overviewfiles?.[0]?.fileurl;
    const encodedImageUrl = imageUrl ? encodeURIComponent(imageUrl) : '';
    router.push(`/courses/${course?.id}${encodedImageUrl ? `?courseImage=${encodedImageUrl}` : ''}`);
  };
 
  const imageUrl = course?.overviewfiles?.[0]?.fileurl;
  const token = "6ed5647e0a06379844961c4ffa1cdeaf";
  if (imageUrl) {
    console.log("IMAGEE", imageUrl + '?token=' + token);
  }
  return (
    <>
      <div
        key={idx}
        className={`${hasBorder ? "border" : ""
          } overflow-hidden shadow-lg rounded-xl bg-[#CCCCCC] border border-gray-200 course-box flex flex-col max-md:hidden !p-2`}
      >
        <div className="relative w-full h-48 md:h-64">
            {!!course?.overviewfiles?.length && course?.overviewfiles?.[0]?.fileurl && (
              <Image   src={course.overviewfiles[0].fileurl+'?token='+"6ed5647e0a06379844961c4ffa1cdeaf"} alt="Course thumbnail" fill className="object-cover rounded-xl" />
            )}
        </div>
        <div className="p-4 md:p-6 text-left flex flex-col flex-grow">
          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
            {course?.fullname || ''}
          </h3>
          <p dangerouslySetInnerHTML={{__html:course?.summary || ''}} className="text-gray-600 text-xs md:text-sm  flex-grow leading-relaxed">
          </p>

          {/* {course?.price && (
            <p className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">
              ₹{course.price.toLocaleString()}
            </p>
          )} */}

          {/* {course?.students && (
            <div className="flex items-center mb-3 md:mb-4">
              <svg className="w-3 h-3 md:w-4 md:h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
              </svg>
              <span className="text-blue-600 font-semibold text-xs md:text-sm">
                {course.students} Students Enrolled
              </span>
            </div>
          )} */}

          <Link
            href={`/courses/${course?.id}${imageUrl ? `?courseImage=${imageUrl}?token=${token}` : ''}`} 
            // onClick={handleClick}
            className="inline-flex mt-5 cursor-pointer items-center justify-between w-full bg-[#09256B] hover:bg-blue-800 font-bold text-white font-semibold py-2 md:py-3 px-3 md:px-4 rounded-3xl transition-colors text-sm md:text-base"
          >
            <span>View details</span>
            <svg className="ml-1 md:ml-2 w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
      <div
        key={idx+'-mobile'}
        className={`${hasBorder ? "border" : ""
          } overflow-hidden shadow-lg rounded-xl bg-[#CCCCCC] border border-gray-200 course-box flex flex-col md:hidden p-2`}
      >
        <div className="flex gap-3 items-start">
          <div className="relative w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden">
            {!!course?.overviewfiles?.length && course?.overviewfiles?.[0]?.fileurl && (
            <Image
              src={course.overviewfiles[0].fileurl+'?token='+"6ed5647e0a06379844961c4ffa1cdeaf"}
              alt="Course thumbnail"
              fill
              className="object-contain rounded-xl"
            />
          )}
            {/* {course?.images && (
              <Image
                src={course?.images}
                alt="Course thumbnail"
                fill
                className="object-cover rounded-lg"
              />
            )} */}
          </div>
          <h3 className="text-base font-bold text-gray-900 flex-1 leading-tight text-left mt-5">
            {course?.fullname || ''}
          </h3>
        </div>

        <div className="mt-2 text-left flex flex-col flex-grow">
          {/* <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
            {course.title}
          </h3> */}
          <p dangerouslySetInnerHTML={{__html:course?.summary || ''}} className="text-gray-600 text-xs md:text-sm flex-grow leading-relaxed line-clamp-2">
            {/* {course.summary} */}
          </p>

          {/* {course?.price && (
            <p className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">
              ₹{course.price.toLocaleString()}
            </p>
          )} */}

          {/* {course?.students && (
            <div className="flex items-center mb-3 md:mb-4">
              <svg className="w-3 h-3 md:w-4 md:h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
              </svg>
              <span className="text-blue-600 font-semibold text-xs md:text-sm">
                {course.students} Students Enrolled
              </span>
            </div>
          )} */}

          <div
            // href={`/courses/${course?.course_id}`} 
            onClick={handleClick}
            className="inline-flex mt-3 cursor-pointer items-center justify-between w-full bg-[#09256B] hover:bg-blue-800 font-bold text-white font-semibold py-2 md:py-3 px-3 md:px-4 rounded-3xl transition-colors text-sm md:text-base"
          >
            <span>View details</span>
            <svg className="ml-1 md:ml-2 w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}