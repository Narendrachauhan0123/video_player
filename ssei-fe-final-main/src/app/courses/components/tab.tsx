"use client";

import { useState } from "react";

export default function Tab() {
  const tabs = [
    "View all",
    "CFA Program",
    "FRM Certification",
    "CA Course",
    "Actuarial Science",
  ];

  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div className="px-6 pb-7 max-w-6xl mx-auto mb-6 flex flex-wrap justify-center gap-4">
      {tabs.map((tab, idx) => (
        <button
          key={idx}
          onClick={() => setActiveTab(tab)}
          className={`text-md text-black px-4 py-1.5 cursor-pointer hover:bg-gray-100 border ${
            activeTab === tab ? "border-black" : "border-transparent"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
