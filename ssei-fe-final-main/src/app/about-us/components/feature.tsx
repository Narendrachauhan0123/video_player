"use client";

import React, { useState, useEffect, CSSProperties } from "react";
import { Quote } from "../interface";

const Feature = ({quotes}:{quotes:Quote[]}) => {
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
    
    {/* desktop view */}
    <div className="hidden md:block">
 <section
      className="w-full bg-[#09256B] py-20 flex flex-col justify-center items-center  px-4"
      onMouseEnter={() => isDesktop && setIsHovered(true)}
      onMouseLeave={() => isDesktop && setIsHovered(false)}
    >
      <h2
        className="about-color-heading about-head-1 text-white text-center text-3xl md:text-5xl font-bold mb-6"
        style={getSlideStyles("top")}
      >
        {quotes[0].title}
        {/* We don&apos;t just teach finance — */}
      </h2>

      <h2
        className="about-color-heading   mt-5 about-head-1 text-white text-left font-semibold text-2xl md:text-4xl"
        style={getSlideStyles("left")}
      >
        <span
          style={{
            display: "inline-block",
            width: isHovered ? "100%" : 0,
            whiteSpace: "nowrap",
            overflow: "hidden",
            transition: "width 700ms ease, transform 700ms ease",
            transform: isHovered ? "translateX(0)" : "translateX(-40px)",
          }}
        >
          <div className="">
            {quotes[0].body}
            {/* “we help students master it with <br />
            &nbsp; &nbsp; &nbsp; confidence and curiosity.” */}
          </div>
        </span>
      </h2>

      <h3
        className="text-white text-2xl mt-2 text-center font-semibold"
        style={getSlideStyles("bottom")}
      >
        {quotes[0].author}
        {/* Sanjay Saraf Sir */}
      </h3>
    </section>
    </div>
     
    {/* mobile view */}
  
    <section
      className="w-full md:hidden bg-[#09256B] py-20  justify-center items-center  px-4"
     
    >
      <h2
        className="about-color-heading about-head-1 text-white text-center text-3xl md:text-5xl font-bold mb-6"
      
      >
        We don&apos;t just teach finance —
      </h2>

      <h2
      style={{lineHeight:'1.3em'}}
        className="about-color-heading   mt-5 about-head-1 text-white text-left font-semibold text-lg md:text-4xl"
        
      >
        <span
         
        >
          <div className="text-center">
            “we help students master it with <br />
           confidence and curiosity.”
          </div>
        </span>
      </h2>

      <h3
        className="text-white text-2xl mt-2 text-center font-semibold"
       
      >
        Sanjay Saraf Sir
      </h3>
    </section>
      </>
  );
};

export default Feature;
