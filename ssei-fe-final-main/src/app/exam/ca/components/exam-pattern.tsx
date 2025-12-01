export default function CfaExamPattern() {
  return (
    <section className="bg-[#f5f5f5] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl mb-4 font-bold text-color">
          CFA Exam Pattern
        </h2>
        <p className="text-gray-600 font-bold font-20  mb-6">
          In order to keep the CFAs updated about latest tools & improve the
          hands on experience, The CFA Institute in 2023 introduced a Practical
          Skills Module or PSM which is a combination of videos, MCQs, guided
          practice & case studies.
        </p>

        {/* Subheading */}
        <h3 className="md:text-4xl text-3xl font-semibold mt-10 mb-4">
          CFA Exam Pattern of Each Level
        </h3>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-[#D3EBFF]">
              <tr className="text-color border-none font-semibold">
                <th className="p-6 w-48 border-none font-20">Level</th>
                <th className="p-6 font-20">Exam Focus</th>
                <th className="p-6 font-20">Exam Format</th>
                <th className="p-6 font-20">Exam Duration</th>
              </tr>
            </thead>
            <tbody className="text-gray-800 bg-[#EBF7FF]">
              <tr className="border-none">
                <td className="p-4 text-lg   font-semibold">CFA Level 1</td>
                <td className="p-4 text-lg">
                  Basics of finance and investment
                </td>
                <td className="p-4 text-lg">180 Multiple-Choice Questions</td>
                <td className="p-4 text-lg">
                  Two sessions of 2 hours, 15 mins each
                </td>
              </tr>
              <tr className="border-none">
                <td className="p-4 text-lg font-semibold">CFA Level 2</td>
                <td className="p-4 text-lg">Application of concepts</td>
                <td className="p-4 text-lg">
                  88 Item Set Questions
                  <br />
                  (mini case studies)
                </td>
                <td className="p-4 text-lg">
                  Two sessions of 2 hours, 12 mins each
                </td>
              </tr>
              <tr className="border-none">
                <td className="p-4 text-lg font-semibold">CFA Level 3</td>
                <td className="p-4 text-lg">Portfolio and wealth management</td>
                <td className="p-4 text-lg">
                  11 Essay Questions &<br />
                  11 Item Set Questions
                </td>
                <td className="p-4 text-lg">
                  Two sessions of 2 hours, 12 mins each
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
