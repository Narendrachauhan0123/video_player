import React from "react";

import FeaturedCourses from "app/components/feature-course";
import Footer from "@components/footer";
import HeroSection from "../components/header";
import HeaderWithMarquee from "@components/nav-marque";
import { getHome, getMarque, getTestimonial, getLinkedInReviews } from "api/home";
import OurRanks from "app/components/our-ranks";
import MilestonesSection from "app/components/milestones-section";
import TeacherProfile from "app/components/teacher-profile";
import Medal from "app/components/medal";
import TeachingP from "app/components/teachingP";
import FinanceCareerPath from "app/components/FinancePyramid";
import CustomCTASection from "app/components/custom-cta-section";
import { getCourse } from "api/course";
import { Course } from "interfaces/course";
import LinkedInReviews from "@components/LinkedInReviews";
// import Pyramid from "app/components/pyramid";

// Revalidate this page every 60 seconds (ISR)
export const revalidate = 60;

export default async function Home() {
  const homeContent = await getHome();
  const courses = await getCourse<{courses:Course[]}>();
  const parentCourses = courses.courses.filter(course => {
    const parentField = course.customfields.find(f => f.shortname === 'parentid');
    return !parentField?.value && course.format !== 'site';
  });
  await getTestimonial();
  const marque = await getMarque();
  const linkedInReviews = await getLinkedInReviews();

  if (!homeContent) {
    return <div>Loading...</div>;
  }
  console.log("HOME CONTENT", homeContent);
  console.log("MARQUEEE", marque);
  return (
    <div className="bg-white overflow-x-hidden">
      <HeaderWithMarquee marque={marque} />
      <HeroSection data={homeContent} />
      <MilestonesSection milestones={homeContent?.milestones} />
      <FeaturedCourses
        subtitle="Unlock your potential with our top finance programs."
        title={homeContent?.featured_courses?.title || "Featured Courses"}
        // courses={homeContent?.featured_courses?.courses || []}
        courses={parentCourses||[]}
      />
      {/* <CoursePreview 
      // data={homeContent?.course_preview}
       /> */}
      {homeContent?.rank_holders?.students?.length && <OurRanks
        title={homeContent?.rank_holders?.title || "Our Rank Holders"}
        subtitle={homeContent?.rank_holders?.subtitle || "Celebrating Excellence"}
        description={homeContent?.rank_holders?.description || ""}
        students={homeContent?.rank_holders?.students || []}
      />}
      <TeacherProfile
        teacher={homeContent?.teacher_profile?.teacher}
        show_section={homeContent?.teacher_profile?.show_section !== false}
      />
      {/* <AdvantageSection
        advantages={homeContent?.advantage || []}
        toolkit={homeContent?.success_toolkit || []}
      />
      <ReadyTake data={homeContent?.ready_take} />
      <CTA cta={homeContent?.cta} /> */}
      <Medal />
      <TeachingP />
      <FinanceCareerPath />
      {/* <Pyramid data={homeContent?.pyramid} /> */}
      
      <LinkedInReviews reviews={linkedInReviews} />
      
      <CustomCTASection cta={homeContent?.cta} />
      <Footer data={homeContent?.footer} />
    </div>
  );
}