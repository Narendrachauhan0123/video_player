// import WeightageTable from "@components/WeightageTable";

import { LevelSyllabus } from "interfaces/ca";

// import { LevelSyllabus } from "interfaces/ca";

// const subjectData1: [string, string][] = [
//   ["Corporate Issuers", "5% to 10%"],
//   ["Economics", "5% to 10%"],
//   ["Financial Statement Analysis", "10% to 15%"],
//   ["Quantitative Methods", "5% to 10%"],
//   ["Alternative Investments", "5% to 10%"],
//   ["Derivatives", "5% to 10%"],
//   ["Equity Investments", "10% to 15%"],
//   ["Fixed Income", "10% to 15%"],
//   ["Portfolio Management", "10% to 15%"],
//   ["Ethical and Professional Standards", "10% to 15%"],
// ];

// const subjectData2: [string, string][] = [
//   ["Asset Allocation", "15% to 20%"],
//   ["Portfolio Construction", "15% to 20%"],
//   ["Performance Measurement", "5% to 10%"],
//   ["Derivatives and Risk Management", "10% to 15%"],
//   ["Ethical and Professional Standards", "10% to 15%"],
//   [
//     "Pathways (Portfolio Management or Private Markets or Private Wealth)",
//     "30% to 35%",
//   ],
// ];

  // levels: LevelSyllabus;




interface Props {
  levels: LevelSyllabus[];
  psm:string
}

export default function LevelsSyllabus({ levels,psm}: Props) {
  return (
    <section className="bg-white py-16 px-4">
      <div className="container mx-auto">
        {/* Heading */}
        <div className=" mb-10">
          <h2 className="text-3xl text-center  md:text-left md:text-5xl font-bold text-color">
            Levels & Syllabus
          </h2>
          <p className="text-para-color text-center  md:text-left text-lg font-bold mt-2">
            The CFA program has three levels, each testing a different set of
            skills.
          </p>
        </div>





        {/* Levels of CFA Course */}

        <div className="bg-[#f7f9fc] p-6 rounded-xl py-10 md:px-25 space-y-10">
          <h3 className="md:text-4xl text-center md:text-left  text-2xl font-semibold ">
            The 3 Levels of the CFA Course
          </h3>


 <div className="grid md:grid-cols-2 gap-6">
        {levels?.slice(0, 2).map((level, index) => (
          <div key={level.id}>
            <CfHeading title={`CFA Level ${index + 1}:`} des={level.title!} />
            <div
              dangerouslySetInnerHTML={{ __html: level.content }}
              className="w-full"
            />
          </div>
        ))}
      </div>

      {/* Level 3 */}
      {levels[2] && (
        <div>
          <CfHeading title="CFA Level 3:" des={levels[2].title!} />
          <div
            dangerouslySetInnerHTML={{ __html: levels[2].content }}
            className="w-full"
          />
        </div>
      )}

          {/* Level 1 & 2 Tables */}
          {/* <div className="grid md:grid-cols-2 gap-6">
         
            <div>
              <CfHeading
                title="CFA Level 1:"
                des="Focuses on the basics of finance and investment."
              />
              <WeightageTable data={subjectData1} />
            </div>


            <div>
              <CfHeading
                title="CFA Level 2:"
                des="Deals with valuation and financial analysis."
              />
              <WeightageTable data={subjectData1} />
            </div>
          </div> */}

          {/* Level 3 Table */}
          {/* <div>
            <CfHeading
              title="CFA Level 3:"
              des="Focuses on the basics of finance and investment."
            />

            <WeightageTable data={subjectData2} />
          </div> */}
        </div>

        {/* Practical Skills Module */}





        <div className="bg-[#f7f9fc] py-10 md:px-25 p-6 rounded-xl mt-10">
          <div  dangerouslySetInnerHTML={{ __html: psm }} />
          
          {/* <h2 className="text-2xl md:text-5xl font-bold text-color">
            CFA PSM (Practical Skills Module)
          </h2>
          <p className="text-para-color mt-5  md:font-20 text-md   font-bold mb-10">
            In order to keep the CFAs updated about latest tools & improve the
            hands-on experience, The CFA Institute in 2023 introduced a
            Practical Skills Module or PSM which is a combination of videos,
            MCQs, guided practice & case studies.
          </p>

          <p className="md:text-lg text-sm text-para-color mb-3">
            Along with passing each level, you will now have to clear one CFA
            PSM module in order to achieve your result! The CFA PSM Module
            includes –
          </p>
          <ul className="list-decimal md:text-lg text-sm pl-5 space-y-1  text-para-color">
            <li>Analyst Skills</li>
            <li>Financial Modeling</li>
            <li>Portfolio Development and Construction</li>
            <li>Python, Data Science & AI</li>
            <li>Python Programming Fundamentals</li>
          </ul>
          */}
        </div> 
      </div>
    </section>
  );
}

type CfHeadingProps = {
  title: string;
  des: string;
};

export const CfHeading: React.FC<CfHeadingProps> = ({ title, des }) => {
  return (
    <div className="">
      <h4 className="font-semibold text-gray-800 md:text-2xl text-lg mb-1">{title}</h4>
      <p className="md:text-lg  text-sm font-bold text-color mb-3">{des}</p>
    </div>
  );
};
