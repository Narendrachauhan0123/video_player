"use client";
import React from 'react';
import { Category } from '../../../interfaces/blog';

interface BlogFiltersProps {
  categories: Category[];
  selectedCategory: string;
  sortBy: string;
  searchQuery: string;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: string) => void;
  onSearchChange: (search: string) => void;
}

export default function BlogFilters({
  categories,
  selectedCategory,
  sortBy,
  searchQuery,
  onCategoryChange,
  onSortChange,
  onSearchChange
}: BlogFiltersProps) {
  return (
    <div className="rounded-lg p-4 md:p-6 mb-6 md:mb-8">
      <div className="flex  w-full justify-between items-center gap-4 max-md:flex-col max-md:items-start">
        {/* Section Title */}
        <h2 className="text-lg md:text-3xl font-semibold text-gray-900">SSEI Blogs</h2>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 max-md:flex max-md:flex-wrap  w-[60%] max-md:w-full">
          {/* Categories Filter */}
          <div className='flex space-x-5  w-[50%] max-md:w-full '>
            <div className="flex-1 min-w-0">
              <select
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm bg-white"
              >
                <option value="">Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div className="flex-1 min-w-0">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm bg-white"
              >
                <option value="publishedDate:desc">Sort by</option>
                <option value="publishedDate:desc">Latest First</option>
                <option value="publishedDate:asc">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 sm:flex-2 w-full   max-md:w-full bg-b">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 md:h-5 md:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="block w-full pl-9 md:pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}