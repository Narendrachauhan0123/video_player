"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MockTest } from "api/mock-test";

interface MockTestCardProps {
    mockTest: MockTest;
}

export default function MockTestCard({ mockTest }: MockTestCardProps) {
    const router = useRouter();
    const {
        documentId,
        title,
        price,
        is_free,
        test_count,
    } = mockTest;

    const handleCardClick = () => {
        router.push(`/mock-tests/${documentId}`);
    };

    const handleEnrollClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent card click navigation
        router.push(`/mock-tests/${documentId}`);
    };

    return (
        <div
        onClick={handleCardClick}
        className="bg-white rounded-2xl max-md:p-3 border border-[#CCCCCC] overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer max-md:flex max-md:flex-col max-md:justify-center max-md:items-center max-w-xs max-md:max-w-full"
      >
            <div className="max-md:flex max-md:justify-around">
                {/* Card Header with Image and Badge */}
                <div className="relative h-48 w-80 overflow-hidden max-md:h-25 max-md:w-[40%]">
                    <Image
                        src={mockTest?.thumbnail?.url || "/images/mock-tests.png"}
                        alt="Mock Test Banner"
                        fill
                        className="object-fill rounded-xl"
                    />
                    {/* Test Count Badge */}
                    <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-2 text-sm max-md:text-xs max-md:px-2 max-md:py-1 font-semibold max-md:hidden">
                        {test_count} Tests
                    </div>
                </div>
                {/* Card Body */}
                <div className="p-4 max-md:p-0 max-md:w-[55%]">
                    <div className="  w-[60%] rounded-xl bg-blue-600 text-white p-1 text-center text-xs max-md:mb-2 font-semibold md:hidden   ">
                        {test_count} Tests
                    </div>
                    <h3 className="font-[600] text-[#222222 ] max-md:text-sm mb-3 max-md:mb-0 text-lg leading-tight">
                        {title}
                    </h3>

                    {/* Price */}
                    <div className="mb-4 max-md:mb-5">
                        {is_free ? (
                            <span className="text-green-600  max-md:text-sm font-bold text-xl">Free Course</span>
                        ) : (
                            <span className="text-[#09256B] max-md:text-sm font-bold text-xl">₹{price.toLocaleString()}</span>
                        )}
                    </div>

                    {/* Enroll Button */}
                    <button
                        onClick={handleEnrollClick}
                        className="w-full cursor-pointer  max-md:hidden bg-blue-900 hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-4xl transition-colors duration-200 max-md:px-2 max-md:py-1"
                    >
                        Enroll Now
                    </button>
                </div>
            </div>
            <button
                onClick={handleEnrollClick}
                className="w-[90%] cursor-pointe mb-4 md:hidden bg-blue-900 hover:bg-blue-800 text-white font-semibold py-2 px-4  rounded-4xl transition-colors duration-200"
            >
                Enroll Now
            </button>

        </div>
    );
}