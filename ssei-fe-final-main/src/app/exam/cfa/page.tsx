import HeaderWithMarquee from "@components/nav-marque";
import InfoSection from "../components/info-section";
import WhyChoose from "../components/why-choose";
import EligibilityRequirements from "./components/requirements";
import LevelsSyllabus from "./components/syllabus";
import CfaExamPattern from "./components/exam-pattern";
// import CfaChallenges from "./components/challanges";

import CfaChallenges from "../ca/components/challanges";
import Footer from "@components/footer";
import ReadyTake from "@components/ReadyTake";
import { getCFA } from "api/exam";
import { getMarque } from "api/home";

export default async function CFAExam() {

  const page = await getCFA()
  const marque = await getMarque()

  // const reasons = [
  //   "Global Recognition",
  //   "Exposure to a Variety of Roles in Finance",
  //   "Get Jobs Even After CFA Level 1",
  //   "Better Job Prospects at Top Investment Firms",
  //   "Networking Opportunities for Faster Career Growth",
  //   "Equipped for Analysis and Decision-Making",
  // ];
  return (
    <main>
      <HeaderWithMarquee marque={marque} />
      {/* <InfoSection  /> */}
      <InfoSection about={page.about??''}/>
      {/* <WhyChoose reasons={reasons} /> */}
           <WhyChoose 
             reasons={page.why_cfa} 
             title="Who Should Choose CFA?"
           />
       
            <EligibilityRequirements requirements={page.requirements || []} />
      <LevelsSyllabus levels={page.levels || []} psm={page.psm || ''}/>
      <CfaExamPattern exam_pattern={page.exam_pattern || ''} />
      <CfaChallenges title="Challenges of Becoming a CFA & How To Overcome Them" subtitle="The CFA journey isn’t for the faint-hearted. It’s challenging, demanding, and sometimes feels like you’re climbing Mount Everest—only the mountain is made of finance textbooks. Here are the key hurdles you’ll face and how to overcome them:" advantages={page.challanges || []}/>
      <ReadyTake />
      <Footer />
    </main>
  );
}
