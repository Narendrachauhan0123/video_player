"use client";

import React from "react";
import Image from "next/image";
import { MockTest } from "api/mock-test";

interface MockTestDetailsSidebarProps {
    mockTest: MockTest;
}

export default function MockTestDetailsSidebar({ mockTest }: MockTestDetailsSidebarProps) {
    // Ensure we have fallback values for all required fields [[memory:7181594]]
    const safeMockTest = {
        title: mockTest?.title,
        thumbnail: mockTest?.thumbnail,
        description: mockTest?.description,
        is_free: mockTest?.is_free ?? false,
        price: mockTest?.price,
        test_count: mockTest?.test_count,
        total_questions: mockTest?.total_questions,
        format: mockTest?.format,
        marks_per_question: mockTest?.marks_per_question,
        time_limit: mockTest?.time_limit,
        negative_marking: mockTest?.negative_marking ?? true,
        max_attempts: mockTest?.max_attempts,
        tags: mockTest?.tags
    };

    const {
        title,
        thumbnail,
        description,
        is_free,
        price,
        test_count,
        total_questions,
        format,
        marks_per_question,
        time_limit,
        negative_marking,
        max_attempts,
        tags,
    } = safeMockTest;

    const handleEnrollClick = () => {
        console.log(`Enrolling in: ${title}`);
        // Add enrollment logic here
    };

    return (
        <div className="space-y-6">
            {/* Course Card */}
            <div className="bg-[#F8FAFC]  border border-[#CCCCCC]/70 rounded-lg p-5 max-md:p-3  overflow-hidden">
                {/* Course Image */}
                <div className="relative h-48 w-full overflow-hidden rounded-md">
                    <Image
                        src={thumbnail?.url || "/images/course1.png"}
                        alt={title}
                        fill
                        className="object-cover"
                    />


                </div>

                {/* Course Info */}
                <div className="p-4">

                    {/* Tags */}
                    <div className=" my-2 flex gap-1 space-x-2 flex-wrap">
                        {tags?.map((tag, index) => (
                            <span
                                key={index}
                                className="bg-[#334155] text-white px-4 py-1 text-xs font-semibold rounded-xl"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                    <h3 className="font-semibold text-[#222222] mb-3 text-2xl leading-tight">
                        {title}
                    </h3>
                    <div className=" flex flex-col max-md:flex-row max-md:justify-between max-md:items-center">
                        {/* Price */}
                        <div className="mb-4 max-md:mb-0">
                            {is_free ? (
                                <span className="text-green-600 font-bold text-lg">Free Course</span>
                            ) : (
                                <span className="text-blue-600 font-bold text-lg">₹{price?.toLocaleString()}</span>
                            )}
                        </div>
                        <div className="text-black flex my-5 text-lg font-semibold ">
                            <div className="mr-2">
                                <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11.3 2.47229C10.6373 2.47229 10.1 3.00955 10.1 3.67229C10.1 4.33503 10.6373 4.87229 11.3 4.87229H13.7C14.3628 4.87229 14.9 4.33503 14.9 3.67229C14.9 3.00955 14.3628 2.47229 13.7 2.47229H11.3Z" fill="#005FFF" />
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M5.30005 6.07229C5.30005 4.74681 6.37457 3.67229 7.70005 3.67229C7.70005 5.66052 9.31182 7.27229 11.3 7.27229H13.7C15.6883 7.27229 17.3 5.66052 17.3 3.67229C18.6255 3.67229 19.7 4.74681 19.7 6.07229V19.2723C19.7 20.5978 18.6255 21.6723 17.3 21.6723H7.70005C6.37457 21.6723 5.30005 20.5978 5.30005 19.2723V6.07229ZM16.9486 12.9208C17.4172 12.4522 17.4172 11.6924 16.9486 11.2238C16.4799 10.7551 15.7201 10.7551 15.2515 11.2238L11.3 15.1752L9.74858 13.6238C9.27995 13.1551 8.52015 13.1551 8.05152 13.6238C7.58289 14.0924 7.58289 14.8522 8.05152 15.3208L10.4515 17.7208C10.9201 18.1894 11.6799 18.1894 12.1486 17.7208L16.9486 12.9208Z" fill="#005FFF" />
                                </svg>
                            </div>
                            {test_count} Tests
                        </div>
                    </div>

                    {/* Enroll Button */}
                    <button
                        onClick={handleEnrollClick}
                        className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3 cursor-pointer px-4 rounded-4xl transition-colors duration-200"
                    >
                        Enroll Now
                    </button>
                </div>
            </div>

            <div className="flex flex-col space-y-5">
                {/* Individual Mock Test Details */}
                <div className=" bg-[#F8FAFC] border border-[#CCCCCC]/70 rounded-lg p-6">
                    <h3 className="text-2xl font-bold text-[222222] mb-4">Individual Mock Test Details</h3>

                    <div className="space-y-3 text-lg">
                        <div className="flex justify-start gap-4">
                            <span className="font-bold text-blue-600">Number of Questions:</span>
                            <span className="text-gray-900 font-bold">{total_questions}</span>
                        </div>

                        <div className="flex justify-start gap-4">
                            <span className="font-bold text-blue-600">Format:</span>
                            <span className="text-gray-900 font-bold">{format || "Multiple Choice"}</span>
                        </div>

                        <div className="flex justify-start gap-4">
                            <span className="font-bold text-blue-600">Marks:</span>
                            <span className="text-gray-900 font-bold">{marks_per_question}</span>
                        </div>

                        <div className="flex justify-start gap-4">
                            <span className="font-bold text-blue-600">Time:</span>
                            <span className="text-gray-900 font-bold">{time_limit}</span>
                        </div>

                        <div className="flex justify-start gap-4">
                            <span className="font-bold text-blue-600">Negative Marking:</span>
                            <span className="text-gray-900 font-bold">{negative_marking ? "Yes" : "No"}</span>
                        </div>

                        <div className="flex justify-start gap-4">
                            <span className="font-bold text-blue-600">No. of Attempts:</span>
                            <span className="text-gray-900 font-bold">{max_attempts}</span>
                        </div>
                    </div>
                </div>
                <div className=" bg-[#F8FAFC] border border-[#CCCCCC]/70 rounded-lg p-6">
                    <h3 className="text-3xl font-bold text-[#222222] mb-2">About This Bundle</h3>

                    <div className="space-y-2 text-lg max-md:text-md">
                        <p className="text-[17px]  text-[#222222] max-md:text-sm">{description}</p>
                        <h3 className="text-2xl text-[#222222] mb-2 my-4 font-bold max-md:text-md">Who can access this quiz bundle?</h3>
                        <p className="text-[17px] text-[#222222] max-md:text-sm">
                            {mockTest?.access_description}
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}