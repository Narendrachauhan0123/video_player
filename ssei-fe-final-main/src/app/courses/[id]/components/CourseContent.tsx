// app/course/CourseContent.tsx

import { ICourseContent } from "interfaces/course";



export default function Content({contents}:{contents:ICourseContent[]}) {
  return (
    <section className="bg-[#EBF7FF] mb-10 py-10 px-6 rounded-lg container mx-auto mt-7">
      <h2 className="text-4xl font-bold mb-6">Course content</h2>
      <ul className="divide-y divide-blue-100 text-sm">
        {contents.map(({name,modules}, index) => (
          <li
            key={index}
            className="flex justify-between items-center px-2 py-3 text-sm"
          >
            <span className="text-color font-20 font-semibold">{name}</span>
            <span className="text-gray-500 text-lg">{modules.length} Lectures</span>
          </li>
        ))}
      </ul>

      <div className="text-center mt-8">
        <button
          style={{ padding: "0.5rem 2rem" }}
          className="primary-btn  rounded-md transition"
        >
          View All
        </button>
      </div>
    </section>
  );
}
