import { Course } from "interfaces/course";
import CoursePageCard from "./course-page-card";

// const courses = [
//   {
//     id: 3,
//     tag: "CFA",
//     title: "CFA Level1",
//     description: "Join our Actuarial Science program and secure your future.",
//     students: 1700,
//     images: "/images/course1.png",
//   },

//   {
//     id: 3,
//     tag: "CFA",
//     title: "CFA Level2",
//     description:
//       "Our finance programs are designed to elevate your career prospects.",
//     students: 1700,
//     images: "/images/course2.png",
//   },
//   {
//     id: 3,
//     tag: "CFA",
//     title: "CFA Level3",
//     description:
//       "Our finance programs are designed to elevate your career prospects.",
//     students: 1700,
//     images: "/images/course3.png",
//   },
// ];
interface IProps{
  courses:Course[]
}

export default function CoursesSection({courses}:IProps) {
  console.log(courses,"courses>>>");
  return (
    <section className="px-6 py-12 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-xl md:text-2xl lg:text-4xl font-bold mt-2">Our Courses</h2>
        <p className="text-color font-bold mt-2">
          Unlock your potential with our top finance programs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses?.map((course, idx) => (
          <CoursePageCard key={idx} course={course} idx={`${idx}`} />
        ))}
      </div>

    
    </section>
  );
}
