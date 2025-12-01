import React, { useState, useRef, useEffect } from 'react';
import CourseQuestions from './CourseQues';
import CourseNotes from './CourseNotes';
import CourseDoubts from './CourseDoubts';
import { ICourseContent, IModule,Course } from 'interfaces/course';
import CourseStats from './CourseStats';
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

interface IProps{
  course:Course

  sections:ICourseContent[]
  activeModule:IModule
  setSectionId?: (sectionId: any) => void
  setModuleId?: (moduleId: any, query: { section: any }) => void
}

// Mobile-friendly version of course content
const MobileCourseContent: React.FC<{
  sections: ICourseContent[];
  setModule: (module: IModule, id: string) => void;
}> = ({ sections, setModule }) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [activeModuleId, setActiveModuleId] = useState<number | null>(null);

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const handleSetModule = (module: IModule, sectionName: string, sectionId: string) => {
    setActiveModuleId(module.id);
    setModule(module, sectionId);
    setOpenSections((prev) => ({
      ...prev,
      [sectionName]: true,
    }));
  };

  return (
    <div className="bg-white text-sm">
      <div className="p-4">
        <h2 className="font-semibold text-center text-lg mb-4">Course Content</h2>
        <div className="space-y-2">
          {Array.isArray(sections) &&
            sections.length > 0 &&
            sections.map(({ name, modules, id }) => (
              <MobileDropdownSection
                key={name}
                title={name}
                lectures={modules}
                isOpen={openSections[name]}
                toggle={() => toggleSection(name)}
                onLectureClick={(lecture) => handleSetModule(lecture, name, id.toString())}
                activeModuleId={activeModuleId}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

const MobileDropdownSection: React.FC<{
  title: string;
  lectures: IModule[];
  isOpen: boolean;
  toggle: () => void;
  onLectureClick: (module: IModule) => void;
  activeModuleId: number | null;
}> = ({ title, lectures, isOpen, toggle, onLectureClick, activeModuleId }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div className="mb-2 border border-gray-200 rounded-lg">
      <div
        onClick={toggle}
        className="flex justify-between items-center cursor-pointer p-4 hover:bg-gray-50 rounded-lg"
      >
        <span className="font-medium">{title}</span>
        {isOpen ? (
          <FaChevronUp className="text-gray-600" />
        ) : (
          <FaChevronDown className="text-gray-600" />
        )}
      </div>

      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ height }}
      >
        <div className="px-4 pb-4">
          <ul className="space-y-2">
            {lectures?.map((e) => (
              <li
                key={e.id}
                onClick={() => onLectureClick(e)}
                className={`cursor-pointer px-3 py-2 rounded-md transition-colors ${
                  activeModuleId === e.id
                    ? "bg-blue-100 text-blue-700 font-semibold"
                    : "hover:bg-gray-100"
                }`}
              >
                {e.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const CourseTabs = ({sections,activeModule, setSectionId, setModuleId, course}:IProps) => {
  const [activeTab, setActiveTab] = useState('Notes');

  // Desktop tabs (no Course Content, no Overview, no Transcripts)
  const desktopTabs = ["Notes", "Doubts"];
  // Mobile/Tablet tabs (includes Course Content, no Overview, no Transcripts)
  const mobileTabs = ["Course Content", "Notes", "Doubts"];

  const renderContent = () => {
    switch (activeTab) {
      case "Course Content":
        return setSectionId && setModuleId ? (
          <div className="lg:hidden">
            <MobileCourseContent
              sections={sections}
              setModule={(module, sectionId) => { setSectionId(sectionId); setModuleId(module.id, { section: sectionId }); }}
            />
          </div>
        ) : null;
      case "Overview":
        return (
          <div className="p-4 text-sm" dangerouslySetInnerHTML={{__html:course.summary}}>
            {/* Description
            <div className="">
              <p className="mb-4 para font-semibold">
                The CFA Level I course at SSEI is your gateway to a global
                career in finance and investment. Designed for aspiring analysts
                and finance professionals, the program builds a strong
                foundation in financial tools, ethical standards, and investment
                principles. SSEI&apos;s expert-led, concept-driven approach ensures
                you&apos;re not just exam-ready — you&apos;re industry-ready.
              </p>

              <br />
              <h2 className="font-bold  text-3xl mb-2">What You&apos;ll Learn:</h2>
              <br />
              <ul className="list-disc para list-inside space-y-2">
                <p>
                  <strong>Ethical and Professional Standards</strong> <br />{" "}
                  Understand the CFA Institute Code of Ethics and Standards of
                  Professional Conduct.
                </p>
                <p>
                  <strong>Quantitative Methods</strong> <br /> Master
                  statistics, probabipty, and hypothesis testing for investment
                  analysis.
                </p>
                <p>
                  <strong>Economics</strong> <br /> Learn micro/macro principles
                  that influence markets.
                </p>
                <p>
                  <strong>Financial Reporting and Analysis (FRA)</strong> <br />{" "}
                  Interpret financial statements using IFRS and US GAAP.
                </p>
                <p>
                  <strong>Corporate Issuers</strong> <br /> Understand
                  governance and financing decisions.
                </p>
                <p>
                  <strong>Equity Investments</strong> <br /> Gain insight into
                  valuation techniques and stock selection.
                </p>
                <p>
                  <strong>Fixed Income</strong> <br /> Study bond pricing and
                  interest rate risk.
                </p>
                <p>
                  <strong>Derivatives</strong> <br /> Understand forwards,
                  futures, options, and swaps.
                </p>
                <p>
                  <strong>Alternative Investments</strong> <br /> Explore hedge
                  funds, real estate, and private equity.
                </p>
                <p>
                  <strong>Portfolio Management</strong> <br /> Learn portfolio
                  theory and risk-return analysis.
                </p>
              </ul>
            </div> */}
          </div>
        );
      case "Q&A":
        return <CourseQuestions />;
      case "Notes":
        return <CourseNotes activeModule={activeModule} title="All notes in this course:" />;
      case "Doubts":
        return <CourseDoubts activeModule={activeModule} title="All doubts in this course:" />;
      default:
        return (
          <div className="p-4 text-sm text-gray-500">
            Content for <strong>{activeTab}</strong> is coming soon.
          </div>
        );
    }
  };
  // const lectures = sections.reduce((a,c)=>c.modules.length+a,0)

  return (
    <div className="bg-white rounded w-full">
      {/* Desktop Tabs (hidden on mobile/tablet) */}
      <div className="hidden lg:flex border-b border-[#AAAAAA] bg-[#EBF7FF] pl-10 space-x-6 mb-4">
        {desktopTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 p-4 px-2 border-b-2 cursor-pointer transition-all ${
              activeTab === tab
                ? "border-blue-600 text-blue-600 font-semibold"
                : "border-transparent text-gray-500 hover:text-blue-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Mobile/Tablet Tabs (hidden on desktop) */}
      <div className="lg:hidden border-b border-[#AAAAAA] bg-[#EBF7FF] flex overflow-x-auto mb-4 p-2 scrollbar-hide">
        <div className="flex space-x-1 min-w-max px-3">
          {mobileTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 p-2 px-3 border-b-2 cursor-pointer transition-all text-sm whitespace-nowrap ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600 font-semibold"
                  : "border-transparent text-gray-500 hover:text-blue-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className='w-full lg:w-3/4 mt-8 max-w-6xl'>
        <div className="hidden lg:block">
          <CourseStats modules={sections.length} lectures={sections.reduce((a,c)=>c.modules.length+a,0)} />
        </div>
        <div className='lg:ml-6 m-auto px-4 lg:px-0'>
          {renderContent()}
        </div>
      </div>
      <br />
      <br /> <br /> <br /> <br />
    </div>
  );
};

export default CourseTabs;