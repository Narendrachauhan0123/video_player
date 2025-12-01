import { Metadata } from "next";
import { notFound } from "next/navigation";
import HeaderWithMarquee from "@components/nav-marque";
import Footer from "@components/footer";
import ReadyTake from "@components/ReadyTake";
import { getCFABySlug } from "api/exam";
import FeaturedCourses from "app/components/feature-course";
import { getHome, getMarque } from "api/home";
import { CAData } from "interfaces/ca";
import InfoSection from "../../ca/components/info-section";
import WhyChoose from "app/exam/components/why-choose";
import CFALevelPage from "../components/CFALevelPage";
import ExamFAQ from "app/exam/components/ExamFAQ";
import { cfaLevel1FAQs, cfaLevel2FAQs, cfaLevel3FAQs } from "data/cfa-faq-data";
import { getCourse } from "api/course";
import { Course as CourseType } from "interfaces/course";
import CFAStudentReviews from "../components/CFAStudentReviews";

interface CFAPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export async function generateMetadata({ params }: CFAPageProps): Promise<Metadata> {
  const { slug } = await params;
  const slugValue = slug?.[0] || "level-1";

  const levelTitles = {
    "level-1": "CFA Level I",
    "level-2": "CFA Level II",
    "level-3": "CFA Level III"
  };

  const levelDescriptions = {
    "level-1": "Start your CFA journey with our comprehensive Level I course. Expert guidance for CFA Level I exam preparation.",
    "level-2": "Advance your CFA journey with our Level II course. Comprehensive preparation for CFA Level II exams.",
    "level-3": "Complete your CFA qualification with our Level III course. Expert coaching for CFA Level III exam success."
  };

  const currentLevel = levelTitles[slugValue as keyof typeof levelTitles] || "CFA Level I";
  const description = levelDescriptions[slugValue as keyof typeof levelDescriptions] || levelDescriptions["level-1"];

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

export async function generateStaticParams() {
  return [
    { slug: ['level-1'] },
    { slug: ['level-2'] },
    { slug: ['level-3'] },
  ];
}

// Revalidate this page every 60 seconds (ISR)
export const revalidate = 60;

export default async function DynamicCFAPage({ params }: CFAPageProps) {
  const { slug } = await params;
  const slugValue = slug?.[0] || "level-1";

  if (!slugValue) {
    notFound();
  }

  const [cfaData, homeContent, courses] = await Promise.all([
    getCFABySlug(slugValue),
    getHome(),
    getCourse<{courses:CourseType[]}>()
  ]);
  const parentCourses = courses.courses.filter(course => {
    const parentField = course.customfields.find(f => f.shortname === 'parentid');
    const isParentCourse = !parentField?.value && course.categoryname == "CFA";
    if (!isParentCourse) return false;
    
    // Filter by level based on course fullname
    const fullnameLower = course.fullname?.toLowerCase() || '';
    const levelKeywords = {
      "level-1": ['level 1', 'level i', 'level-1', 'l1'],
      "level-2": ['level 2', 'level ii', 'level-2', 'l2'],
      "level-3": ['level 3', 'level iii', 'level-3', 'l3']
    };
    
    const levelMatches = levelKeywords[slugValue as keyof typeof levelKeywords];
    return levelMatches?.some(keyword => fullnameLower.includes(keyword)) || false;
  });   
  if (!cfaData) {
    notFound();
  }

  // Dynamic title based on slug
  const levelTitles = {
    "level-1": "Level 1",
    "level-2": "Level 2",
    "level-3": "Level 3"
  };

  // const levelNo = {
  //   "level-1": "1",
  //   "level-2": "2",
  //   "level-3": "3"
  // };

  const currentLevel = levelTitles[slugValue as keyof typeof levelTitles] || "Level 1";

  // Map slug to FAQ data
  const faqMap = {
    "level-1": cfaLevel1FAQs,
    "level-2": cfaLevel2FAQs,
    "level-3": cfaLevel3FAQs
  };

  const currentFAQs = faqMap[slugValue as keyof typeof faqMap] || cfaLevel1FAQs;

  // Map slug to ReadyTake content
  const readyTakeContent = {
    "level-1": {
      title: "Ready to take the first step towards a powerful finance career?",
      description: "Join SSEI, Official CFA Institute Prep Provider, today and clear CFA Level 1 on your first attempt!",
      buttons: [
        { label: "Explore CFA Courses", href: "/courses" },
        { label: "Schedule Consultation", href: "/contact-us" }
      ]
    },
    "level-2": {
      title: "Ready to Accelerate Your Finance Career?",
      description: "Join SSEI, Official CFA Institute Prep Provider, and clear the CFA Level 2 on your first attempt!",
      buttons: [
        { label: "Explore CFA Courses", href: "/courses" },
        { label: "Schedule Consultation", href: "/contact-us" }
      ]
    },
    "level-3": {
      title: "Ready to Accelerate Your Finance Career?",
      description: "Join SSEI, Official CFA Institute Prep Provider, and clear the CFA Level 3 on your first attempt!",
      buttons: [
        { label: "Explore CFA Courses", href: "/courses" },
        { label: "Schedule Consultation", href: "/contact-us" }
      ]
    }
  };

  const currentReadyTake = readyTakeContent[slugValue as keyof typeof readyTakeContent] || readyTakeContent["level-1"];

  // Map slug to brochure file
  const brochureFileMap = {
    "level-1": "CFA_Level-1.pdf",
    "level-2": "CFA_Level-2.pdf",
    "level-3": "CFA_Level-3.pdf"
  };

  const brochureFile = brochureFileMap[slugValue as keyof typeof brochureFileMap] || "CFA_Level-1.pdf";
  const marque = await getMarque()
  return (
    <main>
      <HeaderWithMarquee marque={marque} />
      {cfaData.about && <InfoSection
        about={cfaData.about}
        courseTitle={cfaData.title || `CFA ${currentLevel}`}
        enquirySource={`CFA ${currentLevel}`}
        brochureFile={brochureFile}
      />}
      <WhyChoose
        reasons={cfaData.why_cfa || []}
        title={`Why You Should Choose CFA ${currentLevel}?`}
      />
      <section id="featured-courses">
        <FeaturedCourses
          showTabs={false}  
          courses={parentCourses}
          title={`Explore Our CFA ${currentLevel} Courses`}
          subtitle={`Crack the CFA ${currentLevel} exam in your first attempt with SSEI's substance-based methodology.`}
        />
      </section>
      {cfaData && <CFALevelPage data={cfaData as CAData} />}
      {/* <CfaChallenges 
        title="CFA Career Prospects" 
        subtitle="The various lucrative career prospects that the CFA course offers are:"
        advantages={cfaData.careers || cfaData.challanges || []}
      /> */}
      <CFAStudentReviews 
        level={slugValue as "level-1" | "level-2" | "level-3"}
        students={homeContent?.rank_holders?.students || []}
      />
      <ReadyTake data={currentReadyTake} />
      <ExamFAQ faqs={currentFAQs} title="Frequently Asked Questions" />
      <Footer data={homeContent?.footer} />
    </main>
  );
}