"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MockTest } from "api/mock-test";

interface MockTestDetailsContentProps {
    mockTest: MockTest;
}

interface TestModule {
    id: number;
    module_title: string;
    module_number: number;
    module_image: {
        id: number;
        name: string;
        alternativeText: string;
        width: number;
        height: number;
        formats: Record<string, any>;
        hash: string;
        ext: string;
        mime: string;
        size: number;
        url: string;
        provider: string;
        provider_metadata: Record<string, any>;
        createdAt: string;
        updatedAt: string;
    };
    is_live: boolean;
    is_locked: boolean;
}

interface TestModuleCardProps {
    module: TestModule;
    ind: number;
    isLocked?: boolean;
}

function TestModuleCard({ ind, module }: TestModuleCardProps) {
    const { module_title, module_image, is_live,  } = module;

    return (
        <div className="bg-white cursor-pointer rounded-2xl border border-[#CCCCCC]/70 overflow-hidden hover:shadow-lg transition-shadow duration-300 relative max-md:flex max-md:items-center max-md:justify-around max-md:p-2">
            {/* Module Image */}
            <div className="relative h-40 w-full overflow-hidden max-md:rounded-md max-md:w-[35%] max-md:h-18">
                <Image
                    src={module_image?.url || "/images/course1.png"}
                    alt={module_title}
                    fill
                    className="object-cover"
                />

                {/* Status Badges */}
                <div className="absolute top-0 right-0 flex gap-2">
                    {is_live && (
                        <span className="bg-[#EBF7FF] text-green-800 px-2 py-1 text-xs font-semibold">
                            &#8226; Live
                        </span>

                    )}
                    {/* {is_locked && (
                        <span className=" text-white px-2 py-1 text-xs font-semibold">
                            🔒
                        </span>
                    )} */}
                </div>
            </div>

            {/* Module Content */}
            <div className="p-4 max-md:p-2 space-y-5 max-md:w-[60%] max-md:space-y-2">
                <h3 className="font-semibold text-gray-900 text-left text-xl max-md:text-sm">
                    {module_title}
                </h3>
                <p className="text-[#005FFF] font-bold text-md max-md:text-sm">
                    Mock Test - {ind}
                </p>
            </div>
        </div>
    );
}

export default function MockTestDetailsContent({ mockTest }: MockTestDetailsContentProps) {
    // Ensure we have fallback values for all required fields [[memory:7181594]]
    const safeMockTest = {
        test_modules: mockTest?.test_modules || [],
        bundle_description: mockTest?.bundle_description,
        title: mockTest?.title,
        access_description: mockTest?.access_description,
    };

    const { test_modules, title } = safeMockTest;
    
    // State for pagination
    const [displayedModules, setDisplayedModules] = useState(test_modules.slice(0, 4)); // Show first 4 modules initially
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const itemsPerPage = 4;
    const totalPages = Math.ceil(test_modules.length / itemsPerPage);

    const handleLoadMore = () => {
        setLoading(true);
        // Simulate loading delay for better UX
        setTimeout(() => {
            const nextPage = currentPage + 1;
            const startIndex = 0;
            const endIndex = nextPage * itemsPerPage;
            const newModules = test_modules.slice(startIndex, endIndex);
            setDisplayedModules(newModules);
            setCurrentPage(nextPage);
            setLoading(false);
        }, 500);
    };

    return (
        <div className="space-y-8  ">
            <div className="bg-white rounded-lg border-1 border-gray-300 rounded-xl  max-md:px-5 p-6 px-15">
                <div className="flex items-center my-5 space-x-3 text-lg font-bold max-md:hidden">
                    <span onClick={() => {
                        window.history.back();
                    }} className="flex cursor-pointer items-center">
                        <svg width="15" height="15" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M8.20711 13.7071C7.81658 14.0976 7.18342 14.0976 6.79289 13.7071L0.792894 7.70711C0.402369 7.31658 0.402369 6.68342 0.792894 6.29289L6.79289 0.292894C7.18342 -0.0976312 7.81658 -0.0976312 8.20711 0.292894C8.59763 0.683418 8.59763 1.31658 8.20711 1.70711L3.91421 6H15.5C16.0523 6 16.5 6.44772 16.5 7C16.5 7.55229 16.0523 8 15.5 8L3.91421 8L8.20711 12.2929C8.59763 12.6834 8.59763 13.3166 8.20711 13.7071Z" fill="#0F172A" />
                        </svg>
                    </span>
                    <span>Mock Tests</span>
                    <span className="flex items-center">
                        <svg width="12" height="12" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M8.79289 0.292893C9.18342 -0.0976311 9.81658 -0.0976311 10.2071 0.292893L16.2071 6.29289C16.5976 6.68342 16.5976 7.31658 16.2071 7.70711L10.2071 13.7071C9.81658 14.0976 9.18342 14.0976 8.79289 13.7071C8.40237 13.3166 8.40237 12.6834 8.79289 12.2929L13.0858 8L1.5 8C0.947716 8 0.5 7.55229 0.5 7C0.5 6.44772 0.947716 6 1.5 6H13.0858L8.79289 1.70711C8.40237 1.31658 8.40237 0.683418 8.79289 0.292893Z" fill="#0F172A" />
                        </svg>
                    </span>
                    <span className="text-blue-700">{title}</span>
                </div>
                <h2 className="text-3xl font-semibold text-gray-900 mb-10 my-10 max-md:my-5">Content</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10 mb-8 max-md:gap-2">
                    {displayedModules?.map((module, i) => (
                        <TestModuleCard
                            ind={i + 1}
                            key={module.id}
                            module={module}
                            isLocked={module.is_locked}
                        />
                    ))}
                </div>
                
                {/* Load More Button */}
                {currentPage < totalPages && (
                    <div className="text-center mt-8">
                        <button
                            onClick={handleLoadMore}
                            disabled={loading}
                            className="bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8 transition-colors duration-200 disabled:opacity-50 border-2 border-[#09256B] rounded-4xl"
                        >
                            {loading ? 'Loading...' : 'Load More'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}