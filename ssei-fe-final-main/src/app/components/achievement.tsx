"use client";

import { IAchievement } from "interfaces/home";
import React, { useState } from "react";
import { useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
interface IProps {
  achievement: IAchievement;
}

export default function Achievement({ achievement }: IProps) {
  const [, setIsVisible] = useState(false);

  const achievementData = [
    [achievement.ca_students, "CA Students"],
    [achievement.cfa_and_frm_students, "CFA and FRM Students"],
    [achievement.students_trained, "Students trained on Stock Market"],
    [achievement.students_pass_rate, "Students Pass Rate"],
    [achievement.global_alumni, "Global Alumni Placed"],
  ];

  return (
    <>
      <section className="bg-secondary flex md:hidden  block items-center md:mt-10 text-white py-16 overflow-hidden ">
        <div className="container mx-auto px-6">
          <div className="m-auto text-center">
            <div className="w-20 m-auto mb-4">
              <svg
                width="101"
                height="100"
                viewBox="0 0 101 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M80.5 0C76 0 70.5 5 70.5 10H30.5C30.5 5 25 0 20.5 0H0.5V45C0.5 50 5.5 55 10.5 55H21.5C23.5 65 30 73.5 45.5 75V85.4C30.5 87.7 30.5 100 30.5 100H70.5C70.5 100 70.5 87.7 55.5 85.4V75C71 73.5 77.5 65 79.5 55H90.5C95.5 55 100.5 50 100.5 45V0H80.5ZM20.5 45H10.5V10H20.5V45ZM90.5 45H80.5V10H90.5V45Z"
                  fill="#B57D3D"
                />
              </svg>
            </div>

            <div
              className={`transition-all  md:w-2/3 m-auto duration-1000 ease-in-out overflow-hidden `}
              style={{
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <h3 className="text-3xl md:text-5xl mt-7  font-bold mb-10">
                {achievement.title}
              </h3>
              <div className="mb-8">
                <p className="text-white md:text-2xl">
                  {achievement.description}
                </p>
              </div>
            </div>

            <hr className="my-4 " />
          </div>

          <div
            className={`transition-all duration-1000 ease-in-out overflow-hidden 
           `}
            style={{
              transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div className="flex flex-wrap ml-5 md:ml-0 md:justify-center text-center pt-10 gap-6 font-medium text-lg">
              {achievementData.map(([num, label], i) => (
                <div
                  key={i}
                  className="mt-3 mb-3 md:ml-15 pl-6 border-l-4 border-white"
                >
                  <p className="text-5xl md:text-6xl text-left font-bold">
                    {num}
                  </p>
                  <p className="text-sm text-left font-black  uppercase color-secondary mt-1">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(true)}
        className="bg-secondary flex hidden md:block items-center text-white py-16"
      >
        <div style={{ width: "100%" }} className="container mx-auto px-6">
          <div className="m-auto  ">
            {/* <div className="w-20 m-auto mb-4">
              <svg
                width="101"
                height="100"
                viewBox="0 0 101 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M80.5 0C76 0 70.5 5 70.5 10H30.5C30.5 5 25 0 20.5 0H0.5V45C0.5 50 5.5 55 10.5 55H21.5C23.5 65 30 73.5 45.5 75V85.4C30.5 87.7 30.5 100 30.5 100H70.5C70.5 100 70.5 87.7 55.5 85.4V75C71 73.5 77.5 65 79.5 55H90.5C95.5 55 100.5 50 100.5 45V0H80.5ZM20.5 45H10.5V10H20.5V45ZM90.5 45H80.5V10H90.5V45Z"
                  fill="#B57D3D"
                />
              </svg>
            </div> */}

            {/* Slide-1: Achievement Text Block $ */}
            {/* {isVisible
              ? "max-h-[1000px] opacity-100 translate-y-0"
              : "max-h-0 opacity-0 translate-y-8 "} */}
            <div
              className={`transition-all flex  md:w-full m-auto duration-1000 ease-in-out
              `}
              style={{
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <div className="w-2xl self-center">
                <h3
                  style={{ fontSize: "36px" }}
                  className="text-1xl md:text-5xl mt-7  font-bold mb-10"
                >
                  {/* Achievements and Success */}
                  {achievement.title}
                </h3>
                <div className="mb-8">
                  <p className="text-white font-16">
                    {achievement.description}
                  </p>
                </div>
              </div>
              {/* $
              {isVisible
                ? "max-h-[1000px] opacity-100 translate-y-0"
                : "max-h-0 opacity-0 -translate-y-8"} */}
              {/* style=
              {{
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              }} */}
              {/* dransition-all */}
              {/* duration-1000 */}
              <div
                className={` ml-10  ease-in-out 
                `}
              >
<hr className="w-[90%]" />
                <div className="flex   flex-wrap md:justify-left text-center pt-10 pb-4 gap-6 font-medium text-lg">
                  {achievementData.map(([num, label], i) => (
                    <div
                      style={{ width: " 15rem" }}
                      key={i}
                      className="mt-3 mb-3 pl-6 border-l-4 border-white"
                    >
                      <p
                        style={{ fontSize: "30px" }}
                        className="text-5xl md:text-6xl text-left font-bold"
                      >
                        {num}
                      </p>
                      <p
                        style={{ fontSize: "14px" }}
                        className="  text-left   color-secondary mt-1"
                      >
                        {label}
                      </p>
                    </div>
                  ))}
                </div>

                <br />
                <hr className="" />

                <div className="w-full flex justify-end">
                  <InputDropdown />
                </div>
              </div>
            </div>
          </div>
          {/* Slide-2: Metrics Cards */}
        </div>
      </section>
    </>
  );
}

function InputDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {/* Icon button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="p-2 w-full border rounded-md hover:bg-gray-100"
        aria-label="Toggle Input Dropdown"
      >
        <ChevronDown size={18} />
      </button>

      {/* Dropdown above the button */}
      {isOpen && (
        <div
          className="
            absolute right-0 bottom-full mb-2
            w-64 border rounded-md bg-[#F9F5ED] shadow-lg p-3 z-[9999]
          "
        >
          <h1 className="mb-2 text-para-color text-2xl font-semibold">
            Have a question?
          </h1>

          <div className="ques-input">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              className="w-full  border px-3 py-2 rounded-md mb-2 focus:outline-none focus:ring "
            />
          </div>
          <div className="ques-input">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              className="w-full  border px-3 py-2 rounded-md mb-2 focus:outline-none focus:ring "
            />
          </div>
          <div className="ques-input">
            <label htmlFor="city">City</label>
            <input
              id="city"
              name="city"
              type="text"
              placeholder="Enter your City"
              className="w-full  border px-3 py-2 rounded-md mb-2 focus:outline-none focus:ring "
            />
          </div>
        </div>
      )}
    </div>
  );
}
