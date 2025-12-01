import HeaderWithMarquee from "@components/nav-marque";
import Footer from "@components/footer";
import ReadyTake from "@components/ReadyTake";
import { getFRMBySlug } from "api/exam";
import FeaturedCourses from "app/components/feature-course";
import { getHome, getMarque } from "api/home";
import { CAData } from "interfaces/ca";
import WhyChoose from "app/exam/components/why-choose";
import CALevelPage from "../../ca/components/CAFoundationPage";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import InfoSection from "app/exam/ca/components/info-section";
import ExamFAQ from "app/exam/components/ExamFAQ";
import { frmPart1FAQs, frmPart2FAQs } from "data/frm-faq-data";
import { getCourse } from "api/course";
import { Course as CourseType } from "interfaces/course";
import FRMStudentReviews from "../components/FRMStudentReviews";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

// Generate metadata for each level
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const slugValue = slug?.[0] || "part-1";

  const levelTitles = {
    "part-1": "FRM Part 1",
    "part1": "FRM Part 1",
    "part-2": "FRM Part 2",
    "part2": "FRM Part 2"
  };

  const levelDescriptions = {
    "part-1": "Master the fundamentals of risk management with our comprehensive FRM Part 1 course. Foundation of Global Risk Management Expertise.",
    "part1": "Master the fundamentals of risk management with our comprehensive FRM Part 1 course. Foundation of Global Risk Management Expertise.",
    "part-2": "Advance to FRM Part 2 with our expert guidance. Advanced Risk Management Applications and practical implementation.",
    "part2": "Advance to FRM Part 2 with our expert guidance. Advanced Risk Management Applications and practical implementation."
  };

  const currentLevel = levelTitles[slugValue as keyof typeof levelTitles] || "FRM Part 1";
  const description = levelDescriptions[slugValue as keyof typeof levelDescriptions] || levelDescriptions["part-1"];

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

// Generate static params for the two FRM parts
export async function generateStaticParams() {
  return [
    { slug: ['part-1'] },
    { slug: ['part1'] },
    { slug: ['part-2'] },
    { slug: ['part2'] }
  ];
}

// Revalidate this page every 60 seconds (ISR)
export const revalidate = 60;

export default async function DynamicFRMPage({ params }: PageProps) {
  const { slug } = await params;
  const slugValue = slug?.[0] || "part-1"; // Default to part-1 if no slug
  const [safePage, homeContent, courses, marque] = await Promise.all([
    getFRMBySlug(slugValue),
    getHome(),
    getCourse<{courses:CourseType[]}>(),
    getMarque()
  ]);
  const parentCourses = courses.courses.filter(course => {
    const parentField = course.customfields.find(f => f.shortname === 'parentid');
    return !parentField?.value && course.categoryname == "FRM";
  });

  // If no data found for the slug, show 404
  if (!safePage) {
    notFound();
  }

  // Dynamic title based on slug
  const levelTitles = {
    "part-1": "Part 1",
    "part1": "Part 1",
    "part-2": "Part 2",
    "part2": "Part 2"
  };

  const currentLevel = levelTitles[slugValue as keyof typeof levelTitles] || "Part 1";

  // Map slug to FAQ data (normalize both part-1 and part1 variations)
  const normalizedSlug = slugValue.replace(/part-?/, 'part-');
  const faqMap = {
    "part-1": frmPart1FAQs,
    "part-2": frmPart2FAQs
  };

  const currentFAQs = faqMap[normalizedSlug as keyof typeof faqMap] || frmPart1FAQs;

  // ReadyTake content for FRM (same for both parts)
  const readyTakeContent = {
    title: "Ready to take the first step towards a powerful career in risk management?",
    description: "Join SSEI today and experience the difference.",
    buttons: [
      { label: "Explore FRM Courses", href: "/courses" },
      { label: "Schedule Consultation", href: "/contact-us" }
    ]
  };

  // Map slug to brochure file (normalize both part-1 and part1 variations)
  const normalizedSlugForBrochure = slugValue.replace(/part-?/, 'part-');
  const brochureFileMap = {
    "part-1": "FRM_Level-1.pdf",
    "part-2": "FRM_Level-2.pdf"
  };

  const brochureFile = brochureFileMap[normalizedSlugForBrochure as keyof typeof brochureFileMap] || "FRM_Level-1.pdf";
  return (
    <main>
      <HeaderWithMarquee marque={marque} />
      {safePage.about && <InfoSection
        about={safePage.about}
        courseTitle={safePage.title || `FRM ${currentLevel}`}
        enquirySource={`FRM ${currentLevel}`}
        brochureFile={brochureFile}
      />}
      <WhyChoose
        reasons={safePage.why_frm || []}
        title={`Why You Should Choose FRM?`}
      />
      <section id="featured-courses">

      <FeaturedCourses
        showTabs={false}
        title={`Explore Our FRM ${currentLevel} Courses`}
        courses={parentCourses}
        subtitle={`Unlock your potential with SSEI’s top FRM programs.`}
      />
      </section>
      {safePage && <CALevelPage page={safePage as CAData} />}
      {/* <div className="md:mt-4">
        <CfaChallenges
          title="FRM Career Prospects"
          subtitle="The various lucrative career prospects that the FRM course offers are:"
          advantages={safePage.careers}
        />
      </div> */}
      <FRMStudentReviews 
        level={normalizedSlug as "part-1" | "part-2"}
        students={homeContent?.rank_holders?.students || []}
      />
      <ReadyTake data={readyTakeContent} />
      {currentFAQs.length > 0 && <ExamFAQ faqs={currentFAQs} title="Frequently Asked Questions" />}
      <Footer data={homeContent?.footer} />
    </main>
  );
}