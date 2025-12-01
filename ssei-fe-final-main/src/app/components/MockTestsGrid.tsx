"use client";

import React, { useState } from "react";
import { MockTestsResponse, getMockTests } from "api/mock-test";
import MockTestCard from "./MockTestCard";

interface MockTestsGridProps {
    initialData: MockTestsResponse;
}

export default function MockTestsGrid({ initialData }: MockTestsGridProps) {
    const [mockTests, setMockTests] = useState(initialData);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const courseOptions = [
        { value: '', label: 'Course' },
        { value: 'CFA_LEVEL_1', label: 'CFA Level 1' },
        { value: 'CFA_LEVEL_2', label: 'CFA Level 2' },
        { value: 'CFA_LEVEL_3', label: 'CFA Level 3' },
        { value: 'CA', label: 'CA' },
        { value: 'FRM', label: 'FRM' }
    ];

    const loadMockTests = async (page: number, courseFilter?: string, searchTerm?: string) => {
        setLoading(true);
        try {
            const filters: Record<string, unknown> = {};
            
            if (courseFilter) {
                filters['filters[course_type][$eq]'] = courseFilter;
            }
            
            if (searchTerm && searchTerm.trim()) {
                filters['filters[title][$containsi]'] = searchTerm.trim();
            }
            
            const data = await getMockTests(page, 9, filters);
            setMockTests(data);
            setCurrentPage(page);
        } catch (error) {
            console.error('Error loading mock tests:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCourseChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const courseType = event.target.value;
        setSelectedCourse(courseType);
        loadMockTests(1, courseType, searchQuery);
    };

    const handleLoadMore = () => {
        if (currentPage < mockTests.meta.pagination.pageCount) {
            loadMockTests(currentPage + 1, selectedCourse, searchQuery);
        }
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const query = event.target.value;
        setSearchQuery(query);
    };

    const handleSearchSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        loadMockTests(1, selectedCourse, searchQuery);
    };

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header with Filter */}
                <div className="flex flex-col md:flex-row justify-between  items-start md:items-center mb-12 max-md:items-start ">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-0">
                        Mock Tests
                    </h2>
                    
                    {/* Course Filter and Search */}
                    <div className="flex flex-col  border-gray-300  max-md:flex-col-reverse md:flex-row gap-4 w-full md:w-auto">
                        <select
                            value={selectedCourse}
                            onChange={handleCourseChange}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-[#EEEEEE] max-md:w-1/2"
                        >
                            {courseOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        
                        <form onSubmit={handleSearchSubmit} className="relative max-md:w-full">
                            <input
                                type="text"
                                placeholder="Search MockTest"
                                value={searchQuery}
                                onChange={handleSearchChange}
                                className="pl-10 pr-4 py-2 max-md:w-full border border-gray-300 bg-[#EEEEEE] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Mock Tests Grid */}
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : (
                    <>
                        <div className="flex flex-wrap  max-md:justify-center  gap-10 mb-12  mx-auto">
                            {mockTests.data.map((mockTest) => (
                                <MockTestCard key={mockTest.id} mockTest={mockTest} />
                            ))}
                        </div>

                        {/* Load More Button */}
                        {currentPage < mockTests.meta.pagination.pageCount && (
                            <div className="text-center">
                                <button
                                    onClick={handleLoadMore}
                                    disabled={loading}
                                    className="bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8   transition-colors duration-200 disabled:opacity-50 border-2 border-[#09256B] rounded-4xl"
                                >
                                    {loading ? 'Loading...' : 'Load more'}
                                </button>
                            </div>
                        )}

                        {/* Empty State */}
                        {mockTests.data.length === 0 && !loading && (
                            <div className="text-center py-20">
                                <div className="text-gray-500 text-lg">No mock tests found</div>
                                <p className="text-gray-400 mt-2">Try adjusting your filters</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}