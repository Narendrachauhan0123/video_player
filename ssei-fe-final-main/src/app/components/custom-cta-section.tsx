"use client";

import React from "react";
import Link from "next/link";
import SlideButton from "@components/SlideButton";
import { ICTA } from "interfaces/home";

interface IProps {
  cta?: ICTA;
  fallbackTitle?: string;
  fallbackDescription?: string;
}

export default function CustomCTASection({ 
  cta,
  fallbackTitle = "Turning Aspirations into Achievements",
  fallbackDescription = "At Sanjay Saraf Educational Institute, we empower aspiring finance professionals with top-notch education and resources. Join us to gain the skills and knowledge needed to excel in the financial sector."
}: IProps) {
  const title = cta?.title || fallbackTitle;
  const description = cta?.description || fallbackDescription;

  return (
    <section className="bg-primary py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        {/* Header */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight">
          &ldquo;{title}&rdquo;
        </h2>
        
        {/* Description */}
        <p className="text-white text-sm sm:text-base md:text-lg mt-6 sm:mt-8 lg:mt-10 max-w-4xl mx-auto leading-relaxed">
          {description}
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-10 mt-8 sm:mt-10 lg:mt-12 justify-center items-center">
          <Link href="/courses" className="w-full sm:w-auto">
            <SlideButton
              color="#ffffff"
              hoverColor="#09256B"
              bg="#ffffff"
              className="w-full sm:w-auto min-w-[200px] text-center"
              p="px-6 sm:px-8 py-3 sm:py-4"
            >
              Explore Our Courses
            </SlideButton>
          </Link>
          
          <Link href="/contact-us" className="w-full sm:w-auto">
            <SlideButton
              color="#ffffff"
              hoverColor="#09256B"
              bg="#ffffff"
              className="w-full sm:w-auto min-w-[200px] text-center"
              p="px-6 sm:px-8 py-3 sm:py-4"
            >
              Schedule Consultation
            </SlideButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
