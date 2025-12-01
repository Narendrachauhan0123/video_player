"use client";
import React, { useState } from "react";
import FRMTabs from "./FRMTabs";
import { CAData } from "interfaces/ca";
import SyllabusPapers from "../../ca/components/SyllabusPapers";

const FRMLevelPage = ({ page }: { page: CAData }) => {
  const [tab, setTab] = useState(0);

  // Determine current level based on page data
  const getCurrentLevel = () => {
    if (page.id >= 600) return "part-2";
    return "part-1";
  };

  const currentLevel = getCurrentLevel();

  return (
    <div className="bg-[#EEEEEE] flex justify-center items-center px-2 md:px-0">
      <div className="my-6 md:my-10 bg-white container mx-auto flex flex-col justify-center items-center w-full rounded-lg md:rounded-none">
        <FRMTabs tab={tab} setTab={setTab} level={currentLevel} />
        <div className="w-full flex justify-center items-center">
          {tab === 0 && (
            <SyllabusPapers
              papers={page.ca_foundation_syllabus || []}
            />
          )}
          {tab === 1 && (
            <div className="w-full px-6 py-8">
              <div className="max-w-4xl mx-auto">
                <h3 className="text-2xl font-bold mb-4 text-color">Exam Structure</h3>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-para-color text-base leading-relaxed">
                    {page.ca_foundation_exam_structure || "Exam structure information will be displayed here."}
                  </p>
                  {page.exam_pattern && (
                    <div className="mt-4">
                      <h4 className="font-semibold mb-2">Exam Pattern:</h4>
                      <p className="text-para-color text-base">{page.exam_pattern}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          {tab === 2 && (
            <div className="w-full px-6 py-8">
              <div className="max-w-4xl mx-auto">
                <h3 className="text-2xl font-bold mb-4 text-color">Eligibility</h3>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-para-color text-base leading-relaxed">
                    {page.ca_foundation_eligibility || "Eligibility information will be displayed here."}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FRMLevelPage;