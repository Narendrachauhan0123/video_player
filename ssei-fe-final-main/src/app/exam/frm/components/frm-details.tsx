export interface CourseDetail {
  id: number;
  content: string;
}

interface FRMDetailsProps {
  course_details: CourseDetail[];
}

export default function FRMDetails({ course_details }: FRMDetailsProps) {
  return (
    <section className="bg-[#f9f5ee] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="md:text-5xl text-center md:text-left text-3xl font-bold text-color mb-2">
          FRM Course Details
        </h2>
        <p className="text-para-color text-center md:text-lef font-bold text-lg mb-10">
          The program is divided into two parts: Part I FRM &amp; Part II FRM
        </p>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {course_details.map((section, index) =>
        index === course_details.length - 1 ? (
          <div
            key={section.id}
            className="bg-white rounded-lg p-6 md:col-span-2 shadow-sm border border-gray-200"
            dangerouslySetInnerHTML={{ __html: section.content }}
          />
        ) : (
          <div
            key={section.id}
            className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
            dangerouslySetInnerHTML={{ __html: section.content }}
          />
        )
      )}
          {/* <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <h3 className="text-2xl font-semibold mb-3">Part I FRM:</h3>
            <p className="text-md text-para-color mb-4 leading-relaxed">
              Part 1 of FRM teaches you the tools to analyze the topics in Part
              2. This section covers the essentials. You will focus on
              quantitative analysis, risk management principles, financial
              markets, and valuation models.
            </p>
            <h3 className="text-2xl font-semibold mb-2">Part II FRM:</h3>
            <p className="text-md text-para-color leading-relaxed">
              And now you put all these tools you have learned to work. This
              part teaches real-world applications with market, credit, and
              operational risk, even the newest trends in financial markets.
            </p>
          </div> */}

          {/* Eligibility */}
          {/* <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <h3 className="text-2xl font-semibold mb-3">
              FRM Course Eligibility
            </h3>
            <p className="text-md text-para-color leading-relaxed mb-4">
              There aren’t any strict prerequisites to joining the FRM program!
              While it does help to have a background in finance, economics, or
              mathematics. Anyone interested in risk management can enroll.
            </p>
            <p className="text-md text-para-color leading-relaxed">
              You can appear in the Part 1 exam as early as in the 1st year of
              your college. However, to obtain a certificate you need to
              complete both parts of the exam within 4 years of applying for
              Part 1. Along with having a minimum of two years of relevant work
              experience to earn the much-sought-after FRM title.
            </p>
          </div> */}
        </div>

        {/* Highlighted Bottom Note */}
        {/* <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
          <p className="text-md text-gray-800 font-semibold">
            You can complete the FRM Syllabus within a year, but generally, it
            takes 1.5 to 2 years to finish. The exams take place twice a year,
            in May and November, at various locations around the world.
          </p>
        </div> */}
      </div>
    </section>
  );
}
