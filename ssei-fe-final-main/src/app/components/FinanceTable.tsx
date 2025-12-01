'use client';

import React from 'react';

export default function FinanceTable() {
  return (
    <div className="w-full overflow-x-auto overflow-y-auto bg-white p-2 sm:p-4 lg:hidden">
      <div className="min-w-[600px] mx-auto">
        {/* Container with grid */}
        <div className="relative">
          {/* Y-Axis Label */}
          <div className="absolute -left-12 sm:-left-16 top-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-xs sm:text-sm font-semibold text-gray-700">
            Value Addition
            <div className="flex items-center justify-center mt-1">
              <span className="text-[10px] sm:text-xs">Higher the better</span>
              <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </div>
          </div>

          {/* Main Grid Container */}
          <div className="ml-10 sm:ml-12 grid grid-cols-4 grid-rows-4 gap-0 border-2 border-gray-800" style={{ aspectRatio: '1 / 1', minHeight: '500px' }}>
            {/* Row 1 */}
            {/* Cell 1,1 - Top Left - Capital Providers (2x2 span) */}
            <div 
              className="col-span-2 row-span-2 bg-[#2d5016] text-white p-2 sm:p-3 md:p-4 flex items-center justify-center text-center border border-gray-700"
              style={{ backgroundColor: '#2d5016' }}
            >
              <div className="font-semibold text-[10px] sm:text-xs md:text-sm leading-tight">
                Capital Providers<br />
                (Investment Management)<br />
                <span className="text-[#a8d08d]">(CFA)</span>
              </div>
            </div>
            
            {/* Cell 1,3 - Empty - Light beige */}
            <div className="bg-[#f5f5dc] border border-gray-300"></div>
            
            {/* Cell 1,4 - Empty - Light beige */}
            <div className="bg-[#f5f5dc] border border-gray-300"></div>

            {/* Row 2 */}
            {/* Cell 2,3 - Mid Center - Consultancy (2x2 span starting from row 2, col 2) */}
            <div 
              className="col-start-2 col-span-2 row-start-2 row-span-2 bg-[#f5f5dc] text-gray-800 p-2 sm:p-3 md:p-4 flex items-center justify-center text-center border border-gray-700"
            >
              <div className="font-semibold text-[10px] sm:text-xs md:text-sm leading-tight">
                Consultancy<br />
                (Strategy & Growth)
              </div>
            </div>
            
            {/* Cell 2,1 - Empty - Light green (below Capital Providers) */}
            <div className="bg-[#e8f5e9] border border-gray-300"></div>
            
            {/* Cell 2,4 - Empty - Light beige */}
            <div className="bg-[#f5f5dc] border border-gray-300"></div>

            {/* Row 3 */}
            {/* Cell 3,1 - Empty - Very light green */}
            <div className="bg-[#f1f8e9] border border-gray-300"></div>
            
            {/* Cell 3,4 - Mid Right - Investment Banking (2x2 span) */}
            <div 
              className="col-start-3 col-span-2 row-start-3 row-span-2 bg-[#ffb3ba] text-gray-800 p-2 sm:p-3 md:p-4 flex items-center justify-center text-center border border-gray-700"
            >
              <div className="font-semibold text-[10px] sm:text-xs md:text-sm leading-tight">
                Investment banking<br />
                & Sell Side
              </div>
            </div>

            {/* Row 4 */}
            {/* Cell 4,1 - Empty - Very light beige */}
            <div className="bg-[#fafafa] border border-gray-300"></div>
            
            {/* Cell 4,2 - Empty - Light beige */}
            <div className="bg-[#f5f5dc] border border-gray-300"></div>
            
            {/* Cell 4,3 - Empty - Light pink (part of Investment Banking area, but showing gradient) */}
            <div className="bg-[#ffe0e6] border border-gray-300"></div>
            
            {/* Cell 4,4 - Bottom Right - Compliance & Regulation (overlaps with Investment Banking, so positioned absolutely) */}
            <div 
              className="bg-[#c62828] text-white p-2 sm:p-3 md:p-4 flex items-center justify-center text-center border-2 border-gray-800 z-10 relative"
              style={{ backgroundColor: '#c62828' }}
            >
              <div className="font-semibold text-[10px] sm:text-xs md:text-sm leading-tight">
                Compliance &<br />
                Regulation<br />
                <span className="text-[#ffcdd2]">(CA)</span>
              </div>
            </div>
          </div>

          {/* X-Axis Label */}
          <div className="mt-3 sm:mt-4 text-center">
            <div className="text-xs sm:text-sm font-semibold text-gray-700 inline-flex items-center gap-1 sm:gap-2">
              AI Disruption
              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-[10px] sm:text-xs font-normal">AI will eat your lunch</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

