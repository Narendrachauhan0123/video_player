"use client";

import { SuccessToolkit } from "interfaces/home";


const Successes = [
  {
    title: "In-Depth Learning",
    list: [
      "Comprehensive lectures covering every chapter and concept.",
      "Practice and revision sessions to reinforce understanding.",
      "Formula breakdowns for easy recall and application.",
    ],
  },
  {
    title: "Smart Study Tools",
    list: [
      "Visual mind maps for quick topic recall.",
      "Chapter-wise class notes curated for clarity and depth.",
      "Performance tracker to help you stay on schedule and measure progress.",
    ],
  },
  {
    title: "Exam-Ready Support",
    list: [
      "Mock quizzes with solutions to test and refine your knowledge.",
      "Expert mentoring on study plans, exam strategies, and best practices.",
    ],
  },
  {
    title: "Career & Skill Development",
    list: [
      "Career guidance from experienced mentors to shape your future.",
      "Training in practical tools like MS Excel and Word for real-world application.",
    ],
  },
];
interface IProps{
  toolkit:SuccessToolkit[]
}

export default function SuccessSection({toolkit}:IProps) {

  return (
    <div>
      <section className=" md:max-w-6xl md:py-16 px-6  mx-auto ">
        {/* Header */}
        <div className="mb-10">
          <h2 className="md:text-[48px] text-color text-color text-3xl  text-center font-bold mt-2">
            Your Success Toolkit
          </h2>
        </div>

        <div className="">
          <div className="hidden md:block ">
            {toolkit.map((success, index) => (
              <div
                key={index}
                className="success-card hover:shadow-lg p-10  m-4 flex justify-between rounded-2xl  transition-shadow duration-300"
              >
                <SuccessCard key={index} card={success} />
              </div>
            ))}
          </div>

          <div className="md:hidden grid grid-cols-2 gap-2 block ">
            {Successes.map((success, index) => (
              <div
                key={index}
                className="success-card hover:shadow-lg    justify-between rounded-2xl  transition-shadow duration-300"
              >
                <SuccessCardMobile key={index} card={success} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

type CardProps = {
  title: string;
  list?: string[];
};

const SuccessCard = ({ card }: { card: SuccessToolkit }) => {
  const { title, items } = card;
  return (
    <div className=" md:flex ">
      <div className="">
        <h3 className="title w-64">{title}</h3>
      </div>
      <div className="w-2/3">
        <ul>
          {items?.length &&
            items?.map((li, index: number) => (
              <li className="list-disc mt-2 text-gray-600" key={index}>
                {li.name}
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

const SuccessCardMobile = ({ card }: { card: CardProps }) => {
  const { title, list } = card;
  return (
    <div className=" md:flex  p-6">
      <div className="">
        <h3 style={{fontSize:'20px', lineHeight:'1.3em'}} className="title md:w-64">{title}</h3>
      </div>
      <div className="md:w-2/3">
        <ul>
          {list?.length &&
            list?.map((li: string, index: number) => (
              <li style={{fontSize:'12px'}} className="list-disc mt-2 text-gray-600" key={index}>
                {li}
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};