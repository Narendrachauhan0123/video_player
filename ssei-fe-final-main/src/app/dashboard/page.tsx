"use client";
import React from "react";
// import CourseCard from "./components/Cards";
// import DashboardHeader from "app/my-courses/[id]/component/DashbaordHeader";
// import { Course, getUserCourses } from "api/exam";
// import { useAuthStore } from "utils/auth";
import Dashboard from "app/my-courses/components/dashboard";
export default function UserDashboard(){
  return <Dashboard/>
}
// const Dashboard: React.FC = () => {
//   const [username, setUsername] = useState<string | null>("");
//   const [courses, setCourses] = useState<Course[]>([]);
//   const {token, siteInfo} = useAuthStore()

//   const getAllCousers = async (token?: string, userId?: number) => {
//     try {
//       const courses = await getUserCourses(token, userId);
//       setCourses(courses);
//     } catch (error) {
//       console.error("Failed to fetch courses", error);
//     }
//   };

//   useEffect(() => {
//     if(!siteInfo) return 
//     // const username = localStorage.getItem("fullname");
//     // const token = localStorage.getItem("moodleToken") || "";
//     // const userid = localStorage.getItem("userid") || undefined;
//     // setUsername(username);
//     getAllCousers(token!, siteInfo?.userid);
//   }, [siteInfo?.userid]);


//   return (
//     <>
//       <DashboardHeader secondHeader={false} />
//       <div className="min-h-screen bg-[#EEEEEE] p-6">
//         <div className="container ml-5 mr-5 mt-5  mx-auto">
//           <p className="heading_color text-3xl font-semibold">
//             Welcome {username}
//           </p>
//           <p className="text-lg text-color mb-5">Let's start learning!</p>
//           <div className="bg-white rounded-lg p-6 shadow-sm">
//             <h2 className="text-xl font-semibold mb-4 text-blue-900">
//               Available courses
//             </h2>
//             {/* <CourseCard
//             title="CFA Level1 Platinum Nov26 New Format"
//             location="Face To Face Batch will be held at Kolkata"
//             schedule="Monday, Tuesday, Wednesday, Thursday & Friday"
//             time1="10:45 AM to 1:00 PM (Mon, Wed & Fri)"
//             time2="1:30 PM to 3:30 PM (Tue & Thu)"
//             note="Class will be mix of Live and Recorded"
//             image="/images/dashbaord_course.png" // or a local image
//           /> */}

//             {courses?.map((course) => (
//               <CourseCard
//                 key={course.id}
//                 course={course}
//                 token={token}
//                 // title={course.fullname}
//                 // location={"Location info here"}
//                 // schedule="Schedule info here"
//                 // time1="Time1"
//                 // time2="Time2"
//                 // note={""}
//                 // image={`${course?.overviewfiles?.[0]?.fileurl}?token=${token}`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default UserDashboard;
