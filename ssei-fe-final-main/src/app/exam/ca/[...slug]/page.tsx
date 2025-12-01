import HeaderWithMarquee from "@components/nav-marque";
import Footer from "@components/footer";
import ReadyTake from "@components/ReadyTake";
import { getCABySlug } from "api/exam";
import FeaturedCourses from "app/components/feature-course";
import { getHome, getMarque } from "api/home";
import { CAData } from "interfaces/ca";
import InfoSection from "../components/info-section";
import WhyChoose from "app/exam/components/why-choose";
import CALevelPage from "../components/CAFoundationPage";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import ExamFAQ from "app/exam/components/ExamFAQ";
import { caFoundationFAQs, caIntermediateFAQs, caFinalFAQs } from "data/ca-faq-data";
import { getCourse } from "api/course";
import { Course as CourseType } from "interfaces/course";
import CAStudentReviews from "../components/CAStudentReviews";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

// Generate metadata for each level
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const slugValue = slug?.[0] || "foundation";

  const levelTitles = {
    foundation: "CA Foundation",
    intermediate: "CA Intermediate",
    final: "CA Final"
  };

  const levelDescriptions = {
    foundation: "Start your CA journey with our comprehensive Foundation course. Expert guidance for CA Foundation exam preparation.",
    intermediate: "Advance your CA journey with our intermediate level course. Comprehensive preparation for CA Intermediate exams.",
    final: "Complete your CA qualification with our Final level course. Expert coaching for CA Final exam success."
  };

  const currentLevel = levelTitles[slugValue as keyof typeof levelTitles] || "CA Foundation";
  const description = levelDescriptions[slugValue as keyof typeof levelDescriptions] || levelDescriptions.foundation;

  return {
    title: `${currentLevel} - SSEI`,
    description,
    openGraph: {
      title: `${currentLevel} Course - SSEI`,
      description,
      type: 'website',
    },
  };
}

// Generate static params for the three CA levels
export async function generateStaticParams() {
  return [
    { slug: ['foundation'] },
    { slug: ['intermediate'] },
    { slug: ['final'] }
  ];
}

// Revalidate this page every 60 seconds (ISR)
export const revalidate = 60;

export default async function DynamicCAPage({ params }: PageProps) {
  const { slug } = await params;
  const slugValue = slug?.[0] || "foundation"; // Default to foundation if no slug
  const [safePage, homeContent, courses] = await Promise.all([
    getCABySlug(slugValue),
    getHome(),
    getCourse<{courses:CourseType[]}>()
  ]);
  const parentCourses = courses.courses.filter(course => {
    const parentField = course.customfields.find(f => f.shortname === 'parentid');
    return !parentField?.value && course.categoryname == "CA";
  });
  console.log(homeContent, "<homeContent")
  // If no data found for the slug, show 404
  if (!safePage) {
    notFound();
  }

  console.log("CA Page Data:", safePage);
  console.log("Current Slug:", slug);

  // Dynamic title based on slug
  const levelTitles = {
    foundation: "foundation",
    intermediate: "Intermediate",
    final: "Final"
  };

  const currentLevel = levelTitles[slugValue as keyof typeof levelTitles] || "Foundation";

  // Map slug to FAQ data
  const faqMap = {
    "foundation": caFoundationFAQs,
    "intermediate": caIntermediateFAQs,
    "final": caFinalFAQs
  };

  const currentFAQs = faqMap[slugValue as keyof typeof faqMap] || caFoundationFAQs;

  // Map slug to ReadyTake content
  const readyTakeContent = {
    "foundation": {
      title: "Ready to take the first step towards a powerful finance career?",
      description: "Join SSEI today and experience the difference.",
      buttons: [
        { label: "Explore CA Courses", href: "/courses" },
        { label: "Schedule Consultation", href: "/contact-us" }
      ]
    },
    "intermediate": {
      title: "Join thousands who cleared CA Inter with SSEI",
      description: "Learn with Sanjay Saraf Sir's practical, exam-focused training to ace the CA inter exam in your first attempt!",
      buttons: [
        { label: "Explore CA Courses", href: "/courses" },
        { label: "Schedule Consultation", href: "/contact-us" }
      ]
    },
    "final": {
      title: "Join thousands who cleared CA Final with SSEI",
      description: "Learn with Sanjay Saraf Sir's practical, exam-focused training to ace the CA final exam in your first attempt!",
      buttons: [
        { label: "Explore CA Courses", href: "/courses" },
        { label: "Schedule Consultation", href: "/contact-us" }
      ]
    }
  };

  const currentReadyTake = readyTakeContent[slugValue as keyof typeof readyTakeContent] || readyTakeContent["foundation"];

  // Map slug to brochure file
  const brochureFileMap = {
    "foundation": null, // No brochure for foundation
    "intermediate": "CA_Inter.pdf",
    "final": "CA_Final.pdf"
  };

  const brochureFile = brochureFileMap[slugValue as keyof typeof brochureFileMap] || null;
  const marque = await getMarque()

  return (
    <main>
      <HeaderWithMarquee marque={marque} />
      {safePage.about && <InfoSection
        about={safePage.about}
        courseTitle={safePage.title || `CA ${currentLevel}`}
        enquirySource={`CA ${currentLevel}`}
        brochureFile={brochureFile}
      />}
      {safePage.why_ca && safePage.why_ca.length > 0 && <WhyChoose
        reasons={safePage.why_ca}
        title={`Why You Should Choose CA ${currentLevel}?`}
      />}
      <section id="featured-courses">

        <FeaturedCourses
          showTabs={false}
          title={`Our CA ${currentLevel} Courses`}
          courses={parentCourses}
          subtitle={`Unlock your potential with SSEI’s top CA Final programs.`}
        />
      </section>
      {safePage && <CALevelPage page={safePage as CAData} />}
      <CAStudentReviews 
        level={slugValue as "foundation" | "intermediate" | "final"}
        students={homeContent?.rank_holders?.students || []}
      />
      <ReadyTake data={currentReadyTake} />
      {currentFAQs?.length > 0 && <ExamFAQ faqs={currentFAQs} title="Frequently Asked Questions" />}
      <Footer data={homeContent?.footer} />
    </main>
  );
}