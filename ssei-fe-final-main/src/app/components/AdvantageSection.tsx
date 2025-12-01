"use client";
import { API_ENDPOINTS } from "api/endpoints";
import { Advantage, SuccessToolkit } from "interfaces/home";
import Image from "next/image";

interface IProps {
  advantages: Advantage[];
  toolkit: SuccessToolkit[];
}

interface FallbackAdvantage {
  title: string;
  description: string;
  icon: { url: string };
}

interface FallbackToolkit {
  title: string;
  items: { name: string }[];
}
export default function AdvantageSection({ advantages,  }: IProps) {


// Fallback data based on the image
const fallbackToolkit: FallbackToolkit[] = [
  {
    title: "In-Depth Learning",
    items: [
      { name: "Comprehensive lectures covering every chapter and concept." },
      { name: "Practice and revision sessions to reinforce understanding." },
      { name: "Formula breakdowns for easy recall and application." }
    ]
  },
  {
    title: "Smart Study Tools",
    items: [
      { name: "Visual mind maps for quick topic recall." },
      { name: "Chapter-wise class notes curated for clarity and depth." },
      { name: "Performance tracker to help you stay on schedule and measure progress." }
    ]
  },
  {
    title: "Exam-Ready Support",
    items: [
      { name: "Mock quizzes with solutions to test and refine your knowledge." },
      { name: "Expert mentoring on study plans, exam strategies, and best practices." }
    ]
  },
  {
    title: "Career & Skill Development",
    items: [
      { name: "Career guidance from experienced mentors." },
      { name: "Training in practical tools like MS Excel and Word for real-world application." }
    ]
  }
];
  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* What Sets Us Apart Section */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          {/* Header */}
          <div className="mb-8 sm:mb-10 lg:mb-12 text-center">
            <p className="text-xs sm:text-sm uppercase text-gray-600 font-semibold tracking-wide mb-2 sm:mb-3">
              The SSEI Advantage
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 px-4">
              What Sets Us Apart
            </h2>
          </div>

          {/* Four advantage cards */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {advantages?.map((advantage, index) => (
              <AdvantageCard key={index} advantage={advantage} />
            ))}
          </div>
        </div>

        {/* Your Success Toolkit Section */}
        <div>
          {/* Header */}
          <div className="mb-8 sm:mb-10 lg:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 px-4">
              Your Success Toolkit
            </h2>
          </div>

          {/* Four toolkit sections */}
          <div className="w-full flex justify-center items-center">
            <div className="space-y-3 sm:space-y-4 w-full sm:w-[90%] lg:w-[80%]">
              {fallbackToolkit?.map((tool, index) => (
                <ToolkitCard key={index} tool={tool} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const AdvantageCard = ({ advantage }: { advantage: Advantage | FallbackAdvantage }) => {
  const { icon, title,content: description } = advantage as Advantage;
  const url = API_ENDPOINTS.baseUrl.replace("/api", "")
  
  // Handle both Strapi format and fallback format
  const iconUrl = icon?.url ? (icon.url.startsWith('/') ? icon.url : url + icon.url) : null;
  
  // Fallback icons mapping based on common advantage titles
  const getFallbackIcon = (title: string) => {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('pedagogy') || titleLower.includes('teaching')) {
      return '/svg/Apart1.svg';
    } else if (titleLower.includes('support') || titleLower.includes('help')) {
      return '/svg/Apart2.svg';
    } else if (titleLower.includes('flexible') || titleLower.includes('learning')) {
      return '/svg/Apart3.svg';
    } else if (titleLower.includes('career') || titleLower.includes('outcome')) {
      return '/svg/Apart4.svg';
    }
    return '/svg/Apart1.svg'; // Default fallback
  };

  const finalIconUrl = iconUrl || getFallbackIcon(title);

  return (
    <div className="max-w-7xl bg-[#F1F5F9] rounded-xl sm:rounded-2xl p-4 sm:p-6 text-start shadow-sm hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
      <div className="mb-4 sm:mb-6 flex justify-start">
        <div className="relative h-12 w-12 sm:h-16 sm:w-16">
          <Image
            src={finalIconUrl}
            alt={title}
            fill
            className="object-contain"
          />
        </div>
      </div>
      <h3 className="text-lg lg:text-2xl sm:text-lg font-bold mb-3 sm:mb-4 text-gray-900 flex-grow leading-tight">{title}</h3>
      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{__html:description}}></p>
    </div>
  );
};

const ToolkitCard = ({ tool, index }: { tool: SuccessToolkit | FallbackToolkit; index: number }) => {
  const { title, items } = tool;

  // Alternate background colors like in the image - beige/tan and light blue
  const bgColor = index % 2 === 0 ? "bg-[#F9F5ED]" : "bg-blue-50";

  return (
    <div className={`${bgColor} rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:bg-white`}>
      <div className="flex flex-col md:flex-row md:items-center">
        <div className="md:w-[30%] mb-4 md:mb-0 md:pr-4 lg:pr-8">
          <h3 className={`text-xl lg:text-3xl sm:text-xl font-bold text-black leading-tight transition-colors duration-300 ${index % 2 === 0 ? 'hover:text-[#fa8416]' : 'hover:text-[#1653fa]'}`}>
            {title}
          </h3>
        </div>
        <div className="md:w-[70%]">
          <ul className="space-y-1 sm:space-y-1">
            {items?.map((item: { name: string } | string, itemIndex: number) => (
              <li key={itemIndex} className="flex items-start">
                <span className="text-gray-400 mr-2 sm:mr-3 mt-1 text-md sm:text-lg">•</span>
                <span className="text-gray-700 text-md sm:text-base leading-relaxed">
                  {typeof item === 'string' ? item : item.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};