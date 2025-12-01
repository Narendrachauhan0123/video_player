"use client";

import React from "react";

export default function MockTestsHero() {
    return (
        <section className="relative bg-black/70 text-white py-30 overflow-hidden">
            {/* Background Image Overlay */}
            <div 
                className="absolute inset-0 bg-cover bg-center opacity-70 bg-white"
                style={{
                    backgroundImage: "url('/images/mock-tests.png')",
                }}
            />
            
            {/* Black Opacity Overlay */}
            <div className="absolute inset-0 opacity-0.5"></div>
            
            {/* Content */}
            <div className="relative flex flex-col w-full justify-start items-start container mx-auto px-4 ">
                <h1 className="text-4xl md:text-5xl lg:text-[52px] font-bold mb-6 max-md:mb-0 ml-20 max-md:ml-0">
                    Mock Tests
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl mb-8 w-full text-left ml-20 max-md:ml-0">
                    Practice. Improve. Succeed.
                </p>
            </div>
        </section>
    );
}