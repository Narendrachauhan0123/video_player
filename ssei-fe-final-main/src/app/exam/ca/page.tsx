import HeaderWithMarquee from "@components/nav-marque";
import InfoSection from "./components/info-section";
import WhyChoose from "../components/why-choose";

import Footer from "@components/footer";
import ReadyTake from "@components/ReadyTake";
import CAFoundationPage from "./components/CAFoundationPage";
import { getCA } from "api/exam";
import OurRanks from "app/components/our-ranks";
import FeaturedCourses from "app/components/feature-course";
import { getHome, getMarque } from "api/home";
import { CAData } from "interfaces/ca";

export default async function CA() {
  const [safePage, homeContent, marque] = await Promise.all([getCA(), getHome(), getMarque()])
  
  // Ensure safePage has default values if it's null/undefined
  const pageData = safePage || {
    about: null,
    why_ca: [],
    advantage: [],
    foundation: null
  };
  
  return (
    <main>
      <HeaderWithMarquee marque={marque} />
      {pageData.about && <InfoSection
        about={pageData.about}
      />}
      {pageData.why_ca && pageData.why_ca.length > 0 && <WhyChoose 
        reasons={pageData.why_ca} 
        title="Who Should Choose CA?"
      />}
      <FeaturedCourses
        showTabs={false}
        title="Our Top CA Courses"
        courses={homeContent?.featured_courses?.courses || []}
        subtitle="Unlock your potential with our comprehensive CA preparation programs"
      />
      {pageData && <CAFoundationPage page={pageData as CAData} />}
      <OurRanks showtabs={false} students={homeContent?.rank_holders?.students || []} title="Celebrating Our Rank Holders" description="Our rank holders are a reflection of the discipline, support, and high-impact learning we deliver across every course. Whether it's CA, CFA, or FRM, our toppers have consistently proven that the right guidance can unlock extraordinary results." subtitle="Proud Achievers. Proven Excellence." />
      <ReadyTake data={{
        title: "Ready to take the first step towards a powerful finance career?",
        description: " Join SSEI today and experience the difference.",
        buttons: [
          {
            label: "Enroll Now",
            href: "/courses"
          },
          {
            label: "Get Counselling",
            href: "/contact-us"
          }
        ]
      }} />
      <Footer data={homeContent?.footer} />
    </main>
  );
}