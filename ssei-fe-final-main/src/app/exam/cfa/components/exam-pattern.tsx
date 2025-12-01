// function CFAExamTable() {
//   const examData = [
//     {
//       level: 'CFA Level 1',
//       focus: 'Basics of finance and investment',
//       format: '180 Multiple-Choice Questions',
//       duration: 'Two sessions of 2 hours, 15 mins each',
//     },
//     {
//       level: 'CFA Level 2',
//       focus: 'Application of concepts',
//       format: (
//         <>
//           88 Item Set Questions
//           <br />
//           (mini case studies)
//         </>
//       ),
//       duration: 'Two sessions of 2 hours, 12 mins each',
//     },
//     {
//       level: 'CFA Level 3',
//       focus: 'Portfolio and wealth management',
//       format: (
//         <>
//           11 Essay Questions &<br />
//           11 Item Set Questions
//         </>
//       ),
//       duration: 'Two sessions of 2 hours, 12 mins each',
//     },
//   ];



//   return (
//     <table className="min-w-full text-sm text-left">
//       <thead className="bg-[#D3EBFF]">
//         <tr className="text-color border-none font-semibold">
//           <th className="md:p-6 p-3 w-48 border-none md:font-20 text-lg">Level</th>
//           <th className="md:p-6 p-3 md:font-20 text-lg">Exam Focus</th>
//           <th className="md:p-6 p-3 md:font-20 text-lg">Exam Format</th>
//           <th className="md:p-6 p-3 md:font-20 text-lg">Exam Duration</th>
//         </tr>
//       </thead>
//       <tbody className="text-color bg-[#EBF7FF]">
//         {examData.map((exam, index) => (
//           <tr className="border-none" key={index}>
//             <td className="md:p-4 p-2 md:text-lg text-sm font-semibold">{exam.level}</td>
//             <td className="md:p-4 p-2 md:text-lg text-sm">{exam.focus}</td>
//             <td className="md:p-4 p-2 md:text-lg text-sm">{exam.format}</td>
//             <td className="md:p-4 p-2 md:text-lg text-sm">{exam.duration}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// };

interface CfaExamPatternProps {
  exam_pattern: string; // or use the appropriate type
}

export default function CfaExamPattern({ exam_pattern }: CfaExamPatternProps) {

  return (
    <section className="bg-[#f5f5f5] py-16 px-4">
      <div
        className="w-full"
        dangerouslySetInnerHTML={{ __html: exam_pattern }}
      />

      {/* <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl mb-4 font-bold text-color">
          CFA Exam Pattern
        </h2>
        <p className="text-para-color font-bold md:font-20 text-sm  mb-6">
          In order to keep the CFAs updated about latest tools & improve the
          hands on experience, The CFA Institute in 2023 introduced a Practical
          Skills Module or PSM which is a combination of videos, MCQs, guided
          practice & case studies.
        </p>


        <h3 className="md:text-4xl text-2xl font-semibold mt-10 mb-4">
          CFA Exam Pattern of Each Level
        </h3>


        <div className="overflow-x-scroll max-w-full rounded-xl">
           <CFAExamTable />
        </div>
      </div> */}
    </section>
  );
}
