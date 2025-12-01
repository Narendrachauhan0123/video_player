"use client"

import { useEffect, useState } from "react";

export default function InfoSection({ about, currentLevel = '' }: { about: string, currentLevel: string }) {
  const EnquiryArray = [
    { name: "Name", type: "text" },
    { name: "Phone Number", type: "text" },
    { name: "Email", type: "text" },
    { name: "City", type: "text" },
    { name: "Experience", type: "text" },
  ];


  const [isMobile, setIsMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };
  return (
    <section className="max-w-7xl text-center md:text-left mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-start">
      {/* Left Column - Course Info */}
      <div className="md:mr-10 self-center">
        <h1 className="md:text-5xl  text-3xl font-bold mb-8">
          FRM {currentLevel}
        </h1>
        <div dangerouslySetInnerHTML={{ __html: about }} />

        {/* <h2 className="md:text-3xl text-2xl font-semibold mb-4 mt-10">
          What is Chartered Accountancy?
        </h2> */}
        {/* <p className="text-para-color text-md leading-relaxed mb-3">
          FRM full form – Financial Risk Manager (FRM), is a professional
          certification awarded by the {" "}
          <a className="underline" href="#">
            Global Association of Risk Professionals (GARP)
          </a>
          . Experts recognize it worldwide as the standard of expertise in
          financial risk management. The Financial Risk Management certification
          is for people who want to build careers in risk-related fields. This
          includes areas like market risk, credit risk, operational risk, and
          investment management.
        </p> */}

        {/* {(!isMobile || expanded) && (
        <>
          <p className="text-para-color text-md leading-relaxed mb-3">
          The FRM certification is highly regarded within the financial
          industry. The course is often sought by professionals working in
          banking, asset management, insurance, consulting, and regulatory
          agencies. This course is a pretty challenging program covering topics
          related to risk management: quantitative analysis, financial markets,
          valuation models, and risk measurement.
        </p>
        </> */}

        {/* )} */}

        {isMobile && (
          <button
            onClick={toggleExpand}
            className="color-primary font-bold hover:underline focus:outline-none"
          >
            {expanded ? 'Show Less' : 'Read More'}
          </button>
        )}


      </div>

      {/* Right Column - Enquiry Form */}
      <div className="bg-primary self-center text-white md:p-10  p-5 rounded-lg">
        <h2 className="md:text-5xl text-3xl font-bold mb-6">Enquire Now!</h2>
        <form className="space-y-4">
          {EnquiryArray?.map((input, index) => (
            <div key={index}>
              <InquiryInput
                label={input?.name}
                input={{ type: "text", name: input?.name }}
              />
            </div>
          ))}

          <button
            type="submit"
            className="bg-blue-600 mt-3 hover:bg-blue-500 transition w-full py-4 rounded-md font-semibold"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

interface InquiryInputProps {
  label: string;
  input: {
    type: string;
    name: string;
  };
}

const InquiryInput: React.FC<InquiryInputProps> = ({ label, input }) => {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <div>
        <label className="inqui-label" htmlFor={input.name}>
          {label}
        </label>
      </div>
      <div>
        <input
          className="inqui-input w-full mt-3"
          type={input.type}
          name={input.name}
          id={input.name}
          placeholder={`Enter ${input?.name}`}
        />
      </div>
    </div>
  );
};
