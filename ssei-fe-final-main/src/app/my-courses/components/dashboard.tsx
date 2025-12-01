"use client";
import React, { useEffect, useState } from "react";
import DashboardHeader from "app/my-courses/[id]/component/DashbaordHeader";
import { Course, getUserCourses } from "api/exam";
import { useAuthStore } from "utils/auth";
import { useRouter } from "next/navigation";
import CourseCard from "./Cards";
import { useHydration } from "utils/useHydration";
import Loader from "app/components/loder";
import CalendarView from "./CalendarView";

const Dashboard: React.FC = () => {
  const [username] = useState<string | null>("");
  const [courses, setCourses] = useState<Course[]>([]);
  const { token, siteInfo } = useAuthStore();
  const router = useRouter();
  const hydrated = useHydration();
  const [loading,setLoading] = useState(false)

  const getAllCourses = async (token: string, userId: number) => {
    try {
      setLoading(true)
      const courses = await getUserCourses(token, userId);
      setCourses(courses);
    } catch (error) {
      console.error("Failed to fetch courses", error);
    }
     setLoading(true)
  };

  useEffect(() => {
    if (!hydrated) return;
    if (!token) return router.push("/login");
  }, [token, hydrated, router]);

  useEffect(() => {
    if (!siteInfo) return;
    getAllCourses(token!, siteInfo.userid);
  }, [siteInfo, token]);

  if (!token) return;

  return (
    <>
      <DashboardHeader />
      <div className=" mx-auto bg-[#EEEEEE] p-6">
        <div className="container   mx-auto">
          <p className="heading_color text-3xl font-semibold">
            Welcome {username}
          </p>

          <p className="text-lg text-color mb-5">Let&apos;s start learning!</p>
          <div className="bg-white mx-auto  rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-blue-900">
              Available courses
            </h2>
            <div>
              {(loading && (
                <div className="  grid-cols-4  items-stretch md:grid  gap-3 ">
                  {courses.length?courses?.map((course) => (
                    <CourseCard key={course.id} course={course} token={token} />
                  )):<div>No Course Available</div>}
                </div>
              )) || (
                <Loader/>
              )}
            </div>
          </div>

          {/* Calendar Section */}
          <div className="mt-6">
            <CalendarView courses={courses} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
