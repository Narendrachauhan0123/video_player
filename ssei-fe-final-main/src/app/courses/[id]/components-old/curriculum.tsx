import { ICourseContent } from "interfaces/course";

// const courseSections = [
//   {
//     title: "Scope and Objectives of Financial Management",
//     lectures: 5,
//     duration: "2.5 Hours",
//   },
//   { title: "Capital Budgeting", lectures: 6, duration: "3 Hours" },
//   { title: "Cost of Capital", lectures: 4, duration: "2 Hours" },
//   { title: "Capital Structure Theories", lectures: 8, duration: "4 Hours" },
//   { title: "Working Capital Management", lectures: 10, duration: "5 Hours" },
//   { title: "Ratio Analysis", lectures: 2, duration: "1 Hours" },
//   { title: "Dividend Policy", lectures: 5, duration: "2.5 Hours" },
// ];

interface IProps {
  contents: ICourseContent[];
}
export default function Curriculum({ contents }: IProps) {
  return (
    <section className="bg-[#EBF7FF] mb-10 py-10 px-6 rounded-lg max-w-5xl mx-auto mt-10">
      <h2 className="text-4xl font-bold mb-6">Course content</h2>
      <ul className="divide-y divide-blue-100 text-sm">
        {contents.map?.((section, index) => (
          <li
            key={index}
            className="flex divide-y-custom  justify-between items-center px-2 py-3 text-sm"
          >
            <span className="text-color font-20 font-semibold">
              {section.name}
            </span>
            <span className=" color-gray text-lg">
              Sections {section.section}
            </span>
          </li>
        ))}
      </ul>

      <div className="text-center mt-8">
        <button className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-md transition">
          View All
        </button>
      </div>
    </section>
  );
}
