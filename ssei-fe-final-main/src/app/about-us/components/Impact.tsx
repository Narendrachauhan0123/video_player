"use client";
import Image from "next/image";

import React, { useState, useEffect, CSSProperties } from "react";
import { StoryData } from "../interface";
interface IconDivProps {
  icon?: string;
  text?: string;
  isHovered?: boolean;
}

import { baseUrl } from "api";
const IconDiv: React.FC<IconDivProps> = ({ text, isHovered }) => {
  return (
    <div className="w-72 h-62 relative overflow-hidden text-white">
      <div
        className={`
          absolute top-0 left-0 w-full h-full
          px-4 py-6
          transition-all duration-[800ms] ease-[cubic-bezier(0.77,0,0.175,1)]
          transform ${
            isHovered
              ? "translate-x-0 opacity-100"
              : "-translate-x-full opacity-0"
          }
          flex 
          bg-transparent
        `}
      >
        <p className="text-left-icon break-words text-white">{text}</p>
      </div>
    </div>
  );
};
const IconDivMobile: React.FC<IconDivProps> = ({ text, icon }) => {
  console.log(baseUrl + icon, "checking icon");

  return (
    <div className="w-full   m-auto relative text-white">
      <div className="relative w-38 mt-10 h-38 m-auto">
        <Image
          src={baseUrl + icon}
          alt={"text"}
          fill
          className="rounded-md object-contain"
        />
      </div>
      <div
        className={`
         
          px-0 py-6
          
       
        `}
      >
        <p
          style={{ fontSize: "25px" }}
          className="relative  w-47 m-auto text-left-icon  break-words text-white"
        >
          {text}
        </p>
      </div>
    </div>
  );
};

const Impact = ({ about }: { about: StoryData }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getSlideStyles = (
    direction: "top" | "left" | "bottom"
  ): CSSProperties => {
    if (!isDesktop) {
      return {
        opacity: 1,
        transform: "translate(0, 0)",
        width: "auto",
        overflow: "visible",
        whiteSpace: "normal",
        transition: "none",
      };
    }

    if (isHovered) {
      switch (direction) {
        case "top":
          return {
            opacity: 1,
            transform: "translateY(0)",
            transition: "transform 500ms ease, opacity 500ms ease",
          };
        case "left":
          return {
            opacity: 1,
            transition: "opacity 700ms ease",
          };
        case "bottom":
          return {
            opacity: 1,
            transform: "translateY(0)",
            transition: "transform 500ms ease, opacity 500ms ease",
          };
      }
    } else {
      switch (direction) {
        case "top":
          return {
            opacity: 0,
            transform: "translateY(-40px)",
            transition: "transform 500ms ease, opacity 500ms ease",
          };
        case "left":
          return {
            opacity: 0,
            transition: "opacity 700ms ease",
          };
        case "bottom":
          return {
            opacity: 0,
            transform: "translateY(40px)",
            transition: "transform 500ms ease, opacity 500ms ease",
          };
      }
    }
    return {};
  };

  return (
    <>
      {/* // mobile view */}

      <section className="w-full md:hidden relative bg-[#EBF7FF] py-20   mx-auto justify-center items-center  px-4">
        <div className="container mx-auto text-white text-center font-bold mb-6">
          <div>
            <h1 className="second-heading">Our Impact</h1>
            <p className="text-para-color mt-4 text-lg mx-auto">
              {about.impact_title}
              {/* Our greatest achievement? The thousands of success stories we&apos; ve
            helped shape. SSEI alumni are now thriving at Big 4 firms, global
            banks, fintech startups, and Fortune 500 companies. */}
            </p>
          </div>
          <div className=" w-full mt-20 justify-between">
            {
              // [
              //   {
              //     icon: "/svg/impact1.svg",
              //     text: "Over 98% success rate across major courses",
              //   },
              //   {
              //     icon: "/svg/impact2.svg",
              //     text: "Alumni placed across 500+ companies globally",
              //   },
              //   {
              //     icon: "/svg/impact3.svg",
              //     text: "Trusted by students from over 30 countries",
              //   },
              // ]
              about.impact.map((item, index) => (
                <IconDivMobile
                  key={index}
                  icon={item?.icon.url}
                  text={`${item?.content}`}
                />
              ))
            }
          </div>
        </div>
      </section>

      {/* // deskotp view */}

      <div className="hidden md:block">
        <section
          className="w-full bg-[#EBF7FF] py-20   mx-auto justify-center items-center  px-4"
          onMouseEnter={() => isDesktop && setIsHovered(true)}
          onMouseLeave={() => isDesktop && setIsHovered(false)}
        >
          <div
            className="container mx-auto text-white text-center font-bold mb-6"
            style={getSlideStyles("top")}
          >
            <div>
              <h1 className="second-heading">Our Impact</h1>
              <p className="text-para-color mt-4 text-lg mx-auto w-2xl">
                {about.impact_title}
                {/* Our greatest achievement? The thousands of success stories we&apos; ve
            helped shape. SSEI alumni are now thriving at Big 4 firms, global
            banks, fintech startups, and Fortune 500 companies. */}
              </p>
            </div>
            <div className="flex w-full mt-20 justify-between">
              {
                // [
                //   {
                //     icon: "/svg/impact1.svg",
                //     text: "Over 98% success rate across major courses",
                //   },
                //   {
                //     icon: "/svg/impact2.svg",
                //     text: "Alumni placed across 500+ companies globally",
                //   },
                //   {
                //     icon: "/svg/impact3.svg",
                //     text: "Trusted by students from over 30 countries",
                //   },
                // ]
                about.impact.map((item, index) => (
                  <div key={index} className="w-72 ">
                    <div className="relative w-28 h-28 ">
                      <Image
                        src={baseUrl + item.icon.url}
                        alt={"text"}
                        fill
                        className="rounded-md object-contain"
                      />
                    </div>
                  </div>
                ))
              }
            </div>
          </div>

          <div className="flex container mx-auto justify-between ">
            {
              // [
              //   "Over 98% success rate across major courses",

              //   "Alumni placed across 500+ companies globally",

              //   "Trusted by students from over 30 countries",
              // ]
              about.impact.map((item, index) => (
                <div key={index}>
                  <IconDiv isHovered={isHovered} text={item.content} />
                </div>
              ))
            }
          </div>
        </section>
      </div>
    </>
  );
};

export default Impact;
