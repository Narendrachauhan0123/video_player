"use client";

import { Webinar } from "interfaces/home";
import Image from "next/image";
import React, { JSX, useEffect, useState } from "react";

// interface Webinar {
//   title: string;
//   date: string;
//   type: string;
//   description: string;
//   image: string;
// }

// const webinars: Webinar[] = [
//   {
//     title: "Introduction to CFA",
//     date: "3rd April",
//     type: "Webinar 1",
//     description:
//       "The CFA Program is a postgraduate professional certification that tests the knowledge and skills of financial analysts in areas like investment tools, company valuation, portfolio management, and wealth planning",
//     image: "/images/webinar.png",
//   },
//   {
//     title: "Equity Valuation",
//     date: "10th April",
//     type: "Webinar 2",
//     description:
//       "The CFA Program is a postgraduate professional certification that tests the knowledge and skills of financial analysts in areas like investment tools, company valuation, portfolio management, and wealth planning",
//     image: "/images/webinar.png",
//   },
//   {
//     title: "Portfolio Management",
//     date: "17th April",
//     type: "Webinar 3",
//     description:
//       "The CFA Program is a postgraduate professional certification that tests the knowledge and skills of financial analysts in areas like investment tools, company valuation, portfolio management, and wealth planning",
//     image: "/images/webinar.png",
//   },
//   {
//     title: "Ethics in Finance",
//     date: "24th April",
//     type: "Webinar 4",
//     description:
//       "The CFA Program is a postgraduate professional certification that tests the knowledge and skills of financial analysts in areas like investment tools, company valuation, portfolio management, and wealth planning",
//     image: "/images/webinar.png",
//   },
// ];

export default function HomeSlide({
  webinars,
}: {
  webinars: Webinar[];
}): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  // const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % webinars.length);
        setIsFlipping(false);
      }, 700);
    }, 3000);

    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  const getSlideStyle = (index: number) => {
    const relativeIndex =
      (index - activeIndex + webinars.length) % webinars.length;

    const isVisible =
      relativeIndex === 0 || relativeIndex === 1 || relativeIndex === 2;

    if (!isVisible) {
      return {
        zIndex: 0,
        className: "hidden",
      };
    }

    // Base style for second and third slides - no animation, no transform changes
    const baseClassMap = {
      0: "scale-100 blur-none opacity-100",
      1: "translate-y-[60px] scale-[0.95] blur-xs opacity-80",
      2: "translate-y-[120px] scale-[0.90] blur-sm opacity-50",
    };

    const base = baseClassMap[relativeIndex as 0 | 1 | 2];

    // Flip animation ONLY on the active slide
    const flipClass = isFlipping && relativeIndex === 0 ? "flip-animation" : "";

    // For non-active visible slides (1,2) disable transition to keep them static
    const transitionClass =
      relativeIndex === 0 ? "transition-all duration-700 ease-in-out" : "";

    return {
      zIndex: 30 - relativeIndex * 10,
      className: `transform ${base} ${transitionClass} ${flipClass}`,
    };
  };

  return (
    <>
      <style>{`
        .flip-animation {
          animation: flipPage 0.7s ease-in-out forwards;
          transform-style: preserve-3d;
          backface-visibility: hidden;
          transform-origin: top center;
        }

      
      `}</style>

      <div className="relative w-full mx-auto h-[300px] bg-white overflow-hidden perspective-[1200px]">
        <div className="relative h-full">
          {webinars.map((item, index) => {
            const { zIndex, className } = getSlideStyle(index);
            if (className === "hidden") return null;
            // console.log(API_ENDPOINTS.adminUrl + item.banner?.url, "url");
            return (
              <div
                key={index}
                className={`absolute top-0 left-0 w-full ${className}`}
                style={{ zIndex }}
              >
                <div className="bg-[#EDEDED] text-center md:text-left rounded-2xl shadow-xl flex p-4 gap-4 items-center max-w-3xl mx-auto">
                  {item.banner?.url && (
                    <Image
                      src={"http://13.234.37.66:1337" + item.banner?.url}
                      alt={item.title}
                      width={128}
                      height={128}
                      className="object-cover hidden md:block rounded-xl flex-shrink-0"
                    />
                  )}
                  <div>
                    <p className="text-xs">
                      <span className="text-blue-600 font-semibold">
                        {item.type}
                      </span>{" "}
                      &nbsp;&nbsp; {item.date}
                    </p>
                    <h3 className="text-md  text-color font-semibold mt-1 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-para-color  leading-tight">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
