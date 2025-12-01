import HeaderWithMarquee from "@components/nav-marque";
import WhyChoose from "../components/why-choose";
import FRMDetails from "./components/frm-details";
import FRMPatternSyllabus from "./components/frm-pattern";
import Footer from "@components/footer";
import InfoSection from "./components/InforSection";
import ReadyTake from "@components/ReadyTake";
import { getFRM } from "api/exam";
import CfaChallenges from "../ca/components/challanges";
import { getMarque } from "api/home";

export default async function FRM() {
  const page = await getFRM()
  const marque = await getMarque()
  return (
    <main>
      <HeaderWithMarquee marque={marque} />
      <InfoSection about={page.about??''} currentLevel="FRM"/>
      <WhyChoose 
        reasons={page.why_frm} 
        title="Who Should Choose FRM?"
      />
      <FRMDetails course_details={page.course_details || []} />
      <FRMPatternSyllabus weightage={page.weightage || []} />
       <div className="md:mt-4">
        <CfaChallenges title="FRM Career Prospects" subtitle="The various lucrative career prospects that the FRM course offers are:" advantages={page.careers || []}/>
      </div>
      <ReadyTake />
      <Footer />
    </main>
  );
}
