'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export default function FinanceCareerPath() {
  const [isPyramidModalOpen, setIsPyramidModalOpen] = useState(false);
  const [isTable1ModalOpen, setIsTable1ModalOpen] = useState(false);

  const isAnyModalOpen = isPyramidModalOpen || isTable1ModalOpen;

  const closeModal = () => {
    setIsPyramidModalOpen(false);
    setIsTable1ModalOpen(false);
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isAnyModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isAnyModalOpen]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    if (isAnyModalOpen) {
      window.addEventListener('keydown', handleEsc);
    }

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isAnyModalOpen]);

  return (
    <>
      <div className="bg-white p-2 sm:p-4 md:p-6 lg:p-8 md:min-h-screen">
        <div className="max-w-full mx-0">
          {/* Header Section */}
          <div className="text-center mb-8 md:mb-16">
            <h1 className="text-3xl lg:text-5xl xl:text-[55px] md:text-4xl font-bold text-gray-900 mb-4">
              Navigate Your Finance Career Path
            </h1>
            <h2 className="text-xl font-semibold md:text-xl text-gray-700 mb-6">
              Confused about CFA vs CA, or what can I do after an MBA? Start Here!
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed text-lg md:text-base">
              In today&apos;s rapidly evolving financial landscape, choosing the wrong qualification could mean getting stuck
              in roles that AI will soon replace.
            </p>
          </div>

          {/* Desktop View - Single Pyramid Image */}
          <div className="hidden lg:block w-full px-2 sm:px-4 md:px-6 lg:px-8">
            <div className="relative w-full">
              <Image
                src="/pyramid.png"
                alt="Finance Career Path"
                width={1200}
                height={600}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>

          {/* Mobile View - Separate Pyramid and Tables */}
          <div className="lg:hidden w-full px-4 space-y-6">
            {/* Pyramid Section */}
            <div className="space-y-4">
              <div className="relative w-full overflow-hidden">
                <Image
                  src="/mobile_pyramid/mobile_pyramid.png"
                  alt="Finance Career Path Pyramid"
                  width={800}
                  height={800}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
              <div className="flex justify-center">
                <button
                  onClick={() => setIsPyramidModalOpen(true)}
                  className="bg-white border border-gray-300 hover:border-gray-400 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  View full pyramid
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Table Section */}
            <div className="space-y-4">
              <div className="relative w-full overflow-hidden bg-white">
                <Image
                  src="/mobile_pyramid/table_1.png"
                  alt="Finance Career Path Table"
                  width={800}
                  height={600}
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="flex justify-center">
                <button
                  onClick={() => setIsTable1ModalOpen(true)}
                  className="bg-white border border-gray-300 hover:border-gray-400 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  View full table
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pyramid Modal */}
      {isPyramidModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 sm:p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-[95vw] max-w-[95vw] bg-white rounded-lg overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 left-0 right-0 z-20 flex justify-end p-4 pointer-events-none">
              <button
                onClick={closeModal}
                className="bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-colors pointer-events-auto"
                aria-label="Close modal"
              >
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="p-2 sm:p-4" style={{ minWidth: 'fit-content' }}>
              <Image
                src="/mobile_pyramid/full_pyramid.png"
                alt="Finance Career Path Pyramid - Full View"
                width={3000}
                height={2000}
                className="h-auto"
                style={{ width: '400%', maxWidth: 'none' }}
                unoptimized
              />
            </div>
          </div>
        </div>
      )}

      {/* Table Modal */}
      {isTable1ModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 sm:p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-[95vw] max-w-[95vw] bg-white rounded-lg overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 left-0 right-0 z-20 flex justify-end p-4 pointer-events-none">
              <button
                onClick={closeModal}
                className="bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-colors pointer-events-auto"
                aria-label="Close modal"
              >
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="p-2 sm:p-4" style={{ minWidth: 'fit-content' }}>
              <Image
                src="/mobile_pyramid/full_table.png"
                alt="Finance Career Path Table - Full View"
                width={3000}
                height={2000}
                className="h-auto"
                style={{ width: '400%', maxWidth: 'none' }}
                unoptimized
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
