type RequirementItem = {
  id: number;
  content: string;
  title: string | null;
};

type EligibilityRequirementsProps = {
  requirements: RequirementItem[];
};

export default function EligibilityRequirements({ requirements }: EligibilityRequirementsProps) {
  return (
    <section className="bg-[#F9F5ED] md:py-30 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <h2 className="text-3xl text-center md:text-left md:text-5xl font-bold text-color">
            Eligibility & Requirements
          </h2>
          <p className="mt-3 text-para-color text-center md:text-left font-bold  text-lg">
            Becoming a CFA charterholder isn’t easy, but the journey is clear if
            you meet these requirements:
          </p>
        </div>

        {/* Two-column content */}
  {/* Two-column grid for first two requirements */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {requirements.slice(0, 2).map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
            dangerouslySetInnerHTML={{ __html: item.content }}
          />
        ))}
      </div>

      {/* Full-width block for Other Requirements */}
      {requirements[2] && (
        <div
          className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm w-full"
          dangerouslySetInnerHTML={{ __html: requirements[2].content }}
        />
      )}

{/* 
        <div className="grid md:grid-cols-2 gap-6 mb-6">
    
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-semibold font-20 mb-4">
              Educational Requirements
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-para-color text-md">
              <li>
                CFA Level 1 Prep: You can start preparing after completing 12th
                grade. Exams can be given during your pre-final year of
                graduation or before 23 months of your degree
              </li>
              <li>
                CFA Level 2: You’re eligible once you’re in your final year of
                graduation or before 11 months of your degree.
              </li>
              <li>
                To obtain the CFA charter, you must complete your bachelor’s
                degree.
              </li>
            </ul>
          </div>

       
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-semibold font-20 mb-4">Work Experience</h3>
            <ul className="list-disc pl-5 space-y-2 text-para-color text-md">
              <li>
                4,000 hours of work experience acquired over a minimum of 3
                years.
              </li>
              <li>
                This can include professional work, internships, or higher
                education (calculated as 1,000 hours per year).
              </li>
            </ul>
            <p className="mt-4 font-semibold font-20 text-color ">
              Relevant Skills for Work Experience Include:
            </p>
            <ul className="list-disc pl-5 mt-2 text-para-color text-md space-y-1">
              <li>Leadership and teamwork</li>
              <li>Business communication</li>
              <li>Problem-solving and critical thinking</li>
              <li>Professional judgment and time management</li>
              <li>Analytical skills and adaptability</li>
            </ul>
          </div>
        </div>

      
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-semibold font-20 mb-4">Other Requirements</h3>
          <ul className="list-disc pl-5 space-y-2 text-para-color text-md">
            <li>
              A valid international passport (no passport, no CFA—make this your
              first step).
            </li>
            <li>
              You must live in a participating country (almost all countries are
              included except a few like North Korea, Cuba, or the Crimea,
              Sevastopol, Donetsk or Luhansk regions of Ukraine).
            </li>
          </ul>
        </div> */}
      </div>
    </section>
  );
}
