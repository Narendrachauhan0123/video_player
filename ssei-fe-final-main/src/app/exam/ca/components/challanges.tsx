// import ChallengesSection from "@components/ChallengesSection";
import ChallengeCard from "@components/ChillengeCard";
import { Advantage } from "interfaces/ca";

interface IProps{
  advantages:Advantage[]
  title?:string,
  subtitle?:string,
}
export default function CfaChallenges({advantages, title, subtitle}:IProps) {
  // const challenges = [
  //   {
  //     heading: "India’s Top Faculty-Led Training",
  //     body: [
  //       "The CFA syllabus is vast—10 subjects per level from ethics to derivatives.",
  //       "Solution: Break it into manageable chunks with a clear schedule.",
  //     ],
  //   },
  //   {
  //     heading: "Complete Coverage: Foundation to Final",
  //     body: [
  //       "Requires consistent dedication over several months.",
  //       "Solution: Create a disciplined routine and use accountability tools.",
  //     ],
  //   },
  //   {
  //     heading: "Rhythm-Based Learning Approach",
  //     body: [
  //       "Historically low CFA exam pass rates.",
  //       "Solution: Focus on mock exams, smart prep, and clarity.",
  //     ],
  //   },
  // ];

  // const challenges1 = [
  //   {
  //     heading: "Live, Recorded & Hybrid Classes",
  //     body: [
  //       "Exam fees and materials can be expensive.",
  //       "Solution: Budget early and look for scholarships or bundles.",
  //     ],
  //   },
  //   {
  //     heading: "Doubt Clearing & Mentorship Support",
  //     body: [
  //       "Balancing study with work/college is tough.",
  //       "Solution: Use a calendar and realistic time blocks.",
  //     ],
  //   },
  //   {
  //     heading: "Proven Track Record of Toppers",
  //     body: [
  //       "Ethics is crucial for CFA exams and career.",
  //       "Solution: Regularly review the CFA Institute’s Code of Ethics.",
  //     ],
  //   },
  // ];
const [c1,c2] = [advantages.slice(0,3),advantages.slice(3,6)]
  return (
    <div className="md:pt-10">
       <section className="bg-white pb-10 md:pb-0 md:pt-0 pt-10  md:h-[37rem] overflow-hidden  px-4">
            <div className="container mx-auto">
              <h2 className=" text-center md:text-left md:text-5xl text-2xl font-bold text-color md:mb-6">
                {title}
              </h2>
              <p className="text-color text-center md:text-left  font-bold md:font-20 text-sm mt-4 md:mt-0 mx-auto mb-10">{subtitle}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {c1?.map((item, index) => (
                  <div key={index}>
                    <ChallengeCard heading={item.title} body={item.content} />
                    {c2[index] && (
                      <div className="mt-4">
                        <ChallengeCard
                          heading={c2[index].title}
                          body={c2[index].content}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
      {/* <ChallengesSection
        title={title}
        subtitle={subtitle}
        advantages = {advantages}
        // primaryChallenges={advantages.slice(0,3)}
        // secondaryChallenges={advantages.slice(2,5)}
      /> */}
    </div>
  );
}
