"use client";
import { Advantage, IIcon } from "interfaces/home";
import Image from "next/image";

// import { useState } from "react";

// const TABS = [
//   "CFA Program",
//   "FRM Certification",
//   "CA Course",
//   "Actuarial Science",
// ];

// const cardes = [
//   {
//     title: "Proven Success Track Record",
//     description:
//       "With 1 Lakh+ students trained and a 98% success rate, our results speak for themselves. Whether it’s CFA, FRM, CA, or Financial Modeling – we’ve helped students crack it all.",
//     icon: "/svg/Apart1.svg",
//   },
//   {
//     title: "Structured, Student-Centric Pedagogy",
//     description:
//       " We don’t believe in rote learning. Our curated learning paths, regular mocks, and real-world case studies are designed to build deep conceptual clarity and exam confidence.",
//     icon: "/svg/Apart2.svg",
//   },
//   {
//     title: "End-to-End Mentorship & Support",
//     description:
//       "From the moment you enroll to the day you land your dream job, we’re with you every step. Get personal doubt-solving, one-on-one mentoring, and career guidance throughout your journey.",
//     icon: "/svg/Apart3.svg",
//   },
//   {
//     title: "Flexible Learning Modes",
//     description:
//       "Attend live classes, access recorded lectures, or learn on the go via our mobile app – your learning, your pace. Choose the format that fits your lifestyle.",
//     icon: "/svg/Apart4.svg",
//   },
// ];


interface IProps {
  advantages: Advantage[];
  icon: IIcon;
}
export default function UsApart({ advantages, icon }: IProps) {
  // const [activeTab, setActiveTab] = useState("CA Course");

  return (
    <section className="bg-white max-w-6xl py-16 px-6  mx-auto ">
      {/* Header */}
      <div className="mb-10">
        <p className="text-sm text-center uppercase text-black font-bold">
          The SSEI Advantage
        </p>
        <h2 className="md:text-[48px] text-color text-color text-3xl text-center font-bold mt-2">
          What Sets Us Apart
        </h2>
      </div>

      <div className="md:grid text-center md:text-left gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-10">
        <div className="industry-container w-full">
          <div className="w-full">
            <div className="relative h-72 w-full">
              {/* <Image
                src="/images/industry.png"
                alt="Sample"
                fill
                className="object-cover rounded-lg"
              /> */}
              <Image
                src={"http://13.234.37.66:1337" + icon?.profile?.url}
                alt="Sample"
                fill
                className="object-contain rounded-lg"
              />
            </div>
          </div>
          <p className="text-md mt-6  text-center md:text-left  w-full  font-bold  text-black ">
            {icon?.title}
          </p>
          <h2 className="text-3xl font-bold mt-2 mb-5 w-full">{icon?.name}</h2>
          <p className="text-black-600 text-md">{icon?.description}</p>
        </div>
        <div className="col-span-2">
          <div className="md:grid grid-cols-2 gap-4">
            {advantages.map((card, index) => (
              <div className="mt-4 mb-4 md:m-0" key={index}>
                <UsApartCard key={index} card={card} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* View All
      <button className="border border-black text-black px-6 py-2 rounded hover:bg-black hover:text-white transition">
        View all
      </button> */}
    </section>
  );
}

// type CardProps = {
//   icon: string;
//   title: string;
//   description: string;
// };

const UsApartCard = ({ card }: { card: Advantage }) => {
  const { icon, title, description } = card;
  const url = "http://13.234.37.66:1337";

  return (
    <div className="hover:shadow-lg flex flex-col justify-between us_card transition-shadow duration-300 h-full">
      <div>
        <div className="mb-4 relative">
          <div className="relative m-auto md:m-0 h-18 w-18">
            {icon && (
              <Image
                src={url + icon.url}
                alt="Sample"
                fill
                className="object-contain rounded-lg"
              />
            )}
          </div>
        </div>
        <h3 className="text-lg mt-6 font-bold us_title mb-2">{title}</h3>
        <p className="text-sm us_des mt-4 text-gray-600">{description}</p>
      </div>
    </div>
  );
};
