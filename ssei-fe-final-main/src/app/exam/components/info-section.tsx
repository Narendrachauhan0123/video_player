"use client"

import { useEffect, useState } from "react";

export default function InfoSection({about}:{about:string}) {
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
    <section className="container text-center md:text-left mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-start">
      {/* Left Column - Course Info */}
      <div className="md:mr-10 self-center">
        <h1 className="md:text-5xl  text-2xl font-bold mb-8">
          Chartered Financial Analyst (CFA)
        </h1>
        <p className="text-para-color font-bold md:text-2xl text-lg  mb-6">
          The CFA (Chartered Financial Analyst) designation — the gold standard
          for aspiring finance professionals who want to lead in equity
          research, portfolio management, investment banking, and beyond.
        </p>

         <div dangerouslySetInnerHTML={{__html:about}} /> 
{/*          
        <h2 className="md:text-3xl  text-2xl font-semibold mb-4 mt-10">
          What is Chartered Accountancy?
        </h2>
        <p className="text-para-color text-md leading-relaxed mb-3">
          The full form of CFA is Chartered Financial Analyst. It’s a globally
          recognized certification awarded by the CFA Institute, based in the
          United States. Think of it as the black belt in finance, but instead
          of karate chops, you’ll be delivering killer financial strategies!
        </p>
 */}
{/* 
         {(!isMobile || expanded) && (
        <>
          <p className="text-para-color text-md leading-relaxed mb-3">
              The CFA Institute is the organization behind the CFA program.
              Established in 1947, it is now the most prestigious finance
              organization in the world. They are known for their strict ethical
              standards and rigorous curriculum that ensures CFAs are not just
              book-smart but also ethical professionals. With over 190,000 members
              worldwide, it’s a hub for finance professionals who mean
              business—literally.
            </p>
        </>
        */}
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
      <div className="bg-primary self-center text-white md:p-10 p-5 rounded-lg">
        <h2 className="md:text-5xl  text-3xl font-bold mb-6">Enquire Now!</h2>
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
      <div className="text-left">
        <label className="inqui-label text-left" htmlFor={input.name}>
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
