"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { Teacher } from "../../../api/teacher";

interface FacultyCardProps {
  name: string;
  title: string;
  description: string;
  image: string;
  linkedin: string;
  animate: boolean;
  index: number;
}

const FacultyCard = ({
  name,
  title,
  description,
  image,
  linkedin,
  index,
}: FacultyCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentCardRef = cardRef.current;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Add delay based on index for staggered animation
          setTimeout(() => {
            setIsVisible(true);
          }, index * 200);
        }
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (currentCardRef) {
      observer.observe(currentCardRef);
    }

    return () => {
      if (currentCardRef) {
        observer.unobserve(currentCardRef);
      }
    };
  }, [index]);

  return (
    <div ref={cardRef} className="flex mt-5 mb-5 max-w-5xl mx-auto relative">
      {/* IMAGE */}
      <div className="relative z-10 h-96 w-80 md:w-80 rounded-xl shadow-md overflow-hidden flex-shrink-0">
        <Image
          src={image}
          alt={name}
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>

      {/* TEXT BOX */}
      <div className="relative w-[60%] pr-5 overflow-hidden">
        <div
          className={`
            absolute top-0 ml-5 left-0 h-full
            bg-white rounded-2xl shadow-md
            flex flex-col justify-between
            p-4
            transition-all duration-700 ease-out
            ${isVisible 
              ? 'translate-x-0 opacity-100' 
              : '-translate-x-full opacity-0'
            }
          `}
          style={{
            width: "95%",
          }}
        >
          <div className="py-0">
            <h3 className="text-2xl font-semibold text-color mb-2">{name}</h3>
            <p className="color-primary font-20 font-bold mb-2">{title}</p>
          </div>

          <p className="text-para-color text-md text-lg">{description}</p>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            <svg
              width="32"
              height="33"
              viewBox="0 0 32 33"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M29 1.25012H3C2.41008 1.24411 1.84187 1.47238 1.42005 1.88482C0.998227 2.29727 0.757253 2.86021 0.75 3.45012V29.5551C0.758564 30.1442 1.00012 30.7058 1.42179 31.1172C1.84347 31.5285 2.41093 31.7561 3 31.7501H29C29.59 31.7548 30.1578 31.5258 30.5794 31.1131C31.001 30.7003 31.2421 30.1375 31.25 29.5476V3.44262C31.2395 2.85444 30.9972 2.29418 30.5759 1.88363C30.1546 1.47308 29.5883 1.24541 29 1.25012Z"
                fill="#0076B2"
              />
              <path
                d="M5.265 12.6816H9.7925V27.2491H5.265V12.6816ZM7.53 5.43164C8.04928 5.43164 8.5569 5.58566 8.98863 5.87421C9.42036 6.16276 9.75682 6.57287 9.95542 7.05267C10.154 7.53248 10.2059 8.0604 10.1044 8.56967C10.0029 9.07894 9.75263 9.54667 9.38527 9.91368C9.01791 10.2807 8.54994 10.5305 8.04058 10.6315C7.53121 10.7325 7.00333 10.6802 6.52372 10.4811C6.04411 10.282 5.63431 9.9452 5.34618 9.51319C5.05804 9.08119 4.90451 8.57342 4.905 8.05414C4.90566 7.35838 5.18252 6.69134 5.67473 6.1996C6.16694 5.70786 6.83424 5.43164 7.53 5.43164ZM12.6325 12.6816H16.9725V14.6816H17.0325C17.6375 13.5366 19.1125 12.3291 21.315 12.3291C25.9 12.3191 26.75 15.3366 26.75 19.2491V27.2491H22.2225V20.1616C22.2225 18.4741 22.1925 16.3016 19.87 16.3016C17.5475 16.3016 17.1525 18.1416 17.1525 20.0516V27.2491H12.6325V12.6816Z"
                fill="white"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

const FacultyCardMobile = ({
  name,
  title,
  description,
  image,
  linkedin,
}: Omit<FacultyCardProps, 'index'>) => (
  <div style={{ display: "block" }} className="  mt-5 mb-5 mx-auto relative">
    {/* IMAGE */}
    <div className="relative m-auto z-10 h-80 w-full md:w-72 rounded-xl shadow-md overflow-hidden flex-shrink-0">
      <Image
        src={image}
        alt={name}
        fill
        style={{ objectFit: "cover" }}
        priority
      />
    </div>

    {/* TEXT BOX */}
    <div className="relative w-full mt-3 mb-5 text-center  overflow-hidden">
      <div
        className={`
        relative top-0 m-auto left-0 h-full
        bg-white rounded-2xl shadow-md
       
        flex flex-col justify-center
        p-4
      
      `}
      >
        <h3 className="text-2xl font-bold text-color mb-2">{name}</h3>
        <p className="color-primary font-20 font-bold mb-2">{title}</p>
        <p className="text-para-color text-md mb-4">{description}</p>
        <a href={linkedin} target="_blank" rel="noopener noreferrer">
          <svg
            className="m-auto"
            width="32"
            height="33"
            viewBox="0 0 32 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M29 1.25012H3C2.41008 1.24411 1.84187 1.47238 1.42005 1.88482C0.998227 2.29727 0.757253 2.86021 0.75 3.45012V29.5551C0.758564 30.1442 1.00012 30.7058 1.42179 31.1172C1.84347 31.5285 2.41093 31.7561 3 31.7501H29C29.59 31.7548 30.1578 31.5258 30.5794 31.1131C31.001 30.7003 31.2421 30.1375 31.25 29.5476V3.44262C31.2395 2.85444 30.9972 2.29418 30.5759 1.88363C30.1546 1.47308 29.5883 1.24541 29 1.25012Z"
              fill="#0076B2"
            />
            <path
              d="M5.265 12.6816H9.7925V27.2491H5.265V12.6816ZM7.53 5.43164C8.04928 5.43164 8.5569 5.58566 8.98863 5.87421C9.42036 6.16276 9.75682 6.57287 9.95542 7.05267C10.154 7.53248 10.2059 8.0604 10.1044 8.56967C10.0029 9.07894 9.75263 9.54667 9.38527 9.91368C9.01791 10.2807 8.54994 10.5305 8.04058 10.6315C7.53121 10.7325 7.00333 10.6802 6.52372 10.4811C6.04411 10.282 5.63431 9.9452 5.34618 9.51319C5.05804 9.08119 4.90451 8.57342 4.905 8.05414C4.90566 7.35838 5.18252 6.69134 5.67473 6.1996C6.16694 5.70786 6.83424 5.43164 7.53 5.43164ZM12.6325 12.6816H16.9725V14.6816H17.0325C17.6375 13.5366 19.1125 12.3291 21.315 12.3291C25.9 12.3191 26.75 15.3366 26.75 19.2491V27.2491H22.2225V20.1616C22.2225 18.4741 22.1925 16.3016 19.87 16.3016C17.5475 16.3016 17.1525 18.1416 17.1525 20.0516V27.2491H12.6325V12.6816Z"
              fill="white"
            />
          </svg>
        </a>
      </div>
    </div>
  </div>
);

interface FacultySectionProps {
  teachers: Teacher[];
}

const FacultySection = ({ teachers }: FacultySectionProps) => {
  const reversedTeachers = [...teachers].reverse();
  
  return (
    <section className=" bg-[#F9F5ED] md:py-30 py-20">
      <div className="container mx-auto px-4 ">
        <h2 className="md:text-[52px] text-color text-3xl font-bold  text-center mb-2">
          Meet the Faculty
        </h2>
        <p className="text-xl font-bold text-para-color text-center mb-10">
          Experts Who Care
        </p>

        {/* mobile card */}

        <div className=" block md:hidden about-faculty-box gap-8  ">
          {reversedTeachers.map((teacher, index) => (
            <FacultyCardMobile
              key={teacher.id || index}
              name={teacher.name}
              title={teacher.title}
              description={teacher.about}
              image={teacher.profile?.url || "/images/default-faculty.jpg"}
              linkedin={teacher.linkedin_link}
              animate={false}
            />
          ))}
        </div>

        {/* desktop  card */}
        <div className=" hidden md:block about-faculty-box gap-8 md:grid-cols-2 lg:grid-cols-3 ">
          {reversedTeachers.map((teacher, index) => (
            <FacultyCard
              key={teacher.id || index}
              name={teacher.name}
              title={teacher.title}
              description={teacher.about}
              image={teacher.profile?.url || "/images/default-faculty.jpg"}
              linkedin={teacher.linkedin_link}
              animate={false}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacultySection;
