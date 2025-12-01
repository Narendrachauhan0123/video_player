"use client";
import { Course } from "interfaces/course";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
const CourseThumbnail = dynamic(() => import("../../components/CourseThumbnail"), { ssr: true });

interface IProps {
  // course: {
  //   tag?: string;
  //   image?: string;
  //   level?: string;
  //   description: string;
  //   students?: number;
  //   time?: string;
  //   images?: string;
  //   title?: string;
  // };
  course: Course;
  styleCompo?: { border?: string };
  idx: string;
}
export default function CoursePageCard({
  styleCompo = {},
  course,
  idx,
}: IProps) {
  const hasBorder = styleCompo?.border !== "none";
  const router = useRouter();
  const handleClick = () => {
    router.push(`courses/${course.id}`);
  };
  return (
    <>
      <div
        key={idx}
        style={{ padding: 0, background: "transparent" }}
        className={`${
          hasBorder ? "border" : ""
        } overflow-hidden shadow-sm course-box p-0 flex flex-col`}
      >
        <div className="relative w-full h-64 ">
        <CourseThumbnail fileUrl={course.overviewfiles?.[0]?.fileurl} />
        </div>
        <div className=" pt-4 p-4 text-left flex flex-col flex-grow">
          <div className="flex mb-2">
         
          </div>
          <h3 style={{ fontSize: "22px" }} className=" font-bold mt-2">
            {course.fullname}
          </h3>
          <p
            dangerouslySetInnerHTML={{ __html: course.summary }}
            className="text-md pt-2 pb-4 text-black-600 mt-1 flex-grow"
          ></p>

          <div className="flex mt-0">
            <Link
              href={`/courses/${course?.id}`}
              onClick={handleClick}
              className="mt-0 flex icon-button-outline"
            >
              <div className="self-center">Explore Now</div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
