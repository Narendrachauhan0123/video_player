// import ChallengesSection from "@components/ChallengesSection";
// import WeightageTable from "@components/WeightageTable";
import { CfHeading } from "app/exam/cfa/components/syllabus";

// const challenges = [
//   {
//     heading: "Risk Analyst",
//     body: [
//       "The CFA syllabus is vast—10 subjects per level from ethics to derivatives.",
//       "Solution: Break it into manageable chunks with a clear schedule.",
//     ],
//   },
//   {
//     heading: "Investment Analyst",
//     body: [
//       "Requires consistent dedication over several months.",
//       "Solution: Create a disciplined routine and use accountability tools.",
//     ],
//   },
//   {
//     heading: "Financial Analyst",
//     body: [
//       "Historically low CFA exam pass rates.",
//       "Solution: Focus on mock exams, smart prep, and clarity.",
//     ],
//   },
// ];

// const challenges1 = [
//   {
//     heading: "Market Risk Analyst ",
//     body: [
//       "Exam fees and materials can be expensive.",
//       "Solution: Budget early and look for scholarships or bundles.",
//     ],
//   },
//   {
//     heading: "Credit Risk Analyst",
//     body: [
//       "Balancing study with work/college is tough.",
//       "Solution: Use a calendar and realistic time blocks.",
//     ],
//   },
//   {
//     heading: "Compliance Officer",
//     body: [
//       "Ethics is crucial for CFA exams and career.",
//       "Solution: Regularly review the CFA Institute’s Code of Ethics.",
//     ],
//   },
// ];

// const subjectData: [string, string][] = [
//   ["Foundations of Risk Management", "20%"],
//   ["Quantitative Analysis", "20%"],
//   ["Financial Markets and Products", "30%"],
//   ["Valuation and Risk Models", "30%"],
//   ["", ""],
//   ["", ""],
//   ["", ""],
//   ["", ""],
// ];
// const subjectData1: [string, string][] = [
//   ["Market Risk Measurement and Management", "20%"],
//   ["Credit Risk Measurement and Management", "20%"],
//   ["Operational Risk and Resiliency", "20%"],
//   ["Liquidity and Treasury Risk Measurement and Management", "20%"],
//   ["Risk Management and Investment Management", "20%"],
// ];

export interface WeightageItem {
  id: number;
  title: string;
  content: string;
}

interface FRMPatternSyllabusProps {
  weightage: WeightageItem[];
}


export default function FRMPatternSyllabus({ weightage }: FRMPatternSyllabusProps) {
  return (
    <>
      <section className="bg-[#fff] px-6 md:py-12">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <h2 className="md:text-5xl text-center md:text-left text-3xl font-bold mb-2 text-color">
            Pattern & Syllabus
          </h2>
          <p className="text-para-color text-center md:text-left text-lg font-bold mb-10">
            The process of FRM certification includes passing two sequential
            exams: FRM Part 1 and FRM Part 2.
          </p>

          {/* Papers Section */}
          <h3 className="md:text-4xl text-2xl font-semibold text-color md:mb-6">
            Papers and Weightage
          </h3>


           <div className="md:flex md:grid-cols-2 gap-8 mb-12 pt-4">
        {/* FRM Part I */}
        <div className="md:w-[43%] md:mb-0 mb-5">
          <CfHeading
            title="FRM Part I"
            des={weightage[0]?.title || ""}
          />
          <div dangerouslySetInnerHTML={{ __html: weightage[0]?.content || "" }} />
        </div>

        {/* FRM Part II */}
        <div className="md:w-[57%] md:mb-0 mb-5">
          <CfHeading
            title="FRM Part II"
            des={weightage[1]?.title || ""}
          />
          <div dangerouslySetInnerHTML={{ __html: weightage[1]?.content || "" }} />
        </div>
      </div>
          {/* <div className="md:flex md:grid-cols-2 gap-8 mb-12 pt-4">
            <div className="md:w-[43%] md:mb-0 mb-5">
              <CfHeading
                title="FRM Part I"
                des="The part 1 paper brings one hundred multiple-choice questions, and
              it is held in May and November. The duration of the exam is four
              hours."
              />

              <WeightageTable data={subjectData} />
            </div>

            <div className="md:w-[57%] md:mb-0 mb-5">
              <CfHeading
                title="FRM Part II"
                des="The format of this test is the same as that of Part 1, comprising
              100 multiple-choice questions, and the dates of examination for
              both parts are the same."
              />

              <WeightageTable data={subjectData1} />
            </div>
          </div> */}

          {/* Career Prospects */}
        </div>
      </section>
     
    </>
  );
}
