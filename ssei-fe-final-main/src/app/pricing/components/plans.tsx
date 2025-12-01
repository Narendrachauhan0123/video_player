"use client";
import SlideButton from "@components/SlideButton";
import React, { useState } from "react";

const plans = [
  {
    title: "Bronze",
    price: "₹3,499",
    tag: null,
    features: Array(10).fill("0% Transaction Fees"),
  },
  {
    title: "Silver",
    price: "₹5,499",
    tag: null,
    features: Array(10).fill("0% Transaction Fees"),
  },
  {
    title: "Gold",
    price: "₹7,499",
    tag: "Most Popular",
    features: Array(10).fill("0% Transaction Fees"),
    highlight: true,
  },
  {
    title: "Platinum",
    price: "₹9,499",
    tag: null,
    features: Array(10).fill("0% Transaction Fees"),
  },
];

const sessions = ["February", "August", "February", "February"];

export default function PricingPlans() {
  // const [selectedSession, setSelectedSession] = useState("February");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white py-12 px-4 text-center">
      <h2 className="text-lg   text-para-color font-semibold">Affordable</h2>
      <h1 className="second-heading mt-6 mb-14 font-bold  ">Pricing Plans</h1>
      <p className="text-lg mb-4 text-para-color">Please select your session</p>
      <div className="mb-12 flex justify-center gap-12 ">
        {sessions.map((session, index) => (
          <button
            key={index}
            className={`px-8 py-3 border cursor-pointer rounded-full font-bold text-md transition-all duration-200 ${
              selectedIndex === index
                ? "bg-primary text-white border-primary"
                : "text-para-color border-black bg-white"
            }`}
            onClick={() => setSelectedIndex(index)}
          >
            {session}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`rounded-xl border p-4 flex flex-col items-center ${
              plan.highlight
                ? "bg-primary text-white pg-primary"
                : "border-gray-200"
            }`}
          >
            <div className="w-full  text-left mb-4 ">
              <div className="flex justify-between">
                <h3 className="text-lg font-semibold">{plan.title}</h3>
                {plan.tag && (
                  <div className="mt-1 flex  px-2 py-1 text-md font-bold bg-[#005FFF] text-white  rounded-full">
                    <svg
                      width="16"
                      className="mt-1"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M3 0C3.55228 0 4 0.447715 4 1V2H5C5.55228 2 6 2.44772 6 3C6 3.55228 5.55228 4 5 4H4V5C4 5.55228 3.55228 6 3 6C2.44772 6 2 5.55228 2 5V4H1C0.447715 4 0 3.55228 0 3C0 2.44772 0.447715 2 1 2H2V1C2 0.447715 2.44772 0 3 0ZM3 10C3.55228 10 4 10.4477 4 11V12H5C5.55228 12 6 12.4477 6 13C6 13.5523 5.55228 14 5 14H4V15C4 15.5523 3.55228 16 3 16C2.44772 16 2 15.5523 2 15V14H1C0.447715 14 0 13.5523 0 13C0 12.4477 0.447715 12 1 12H2V11C2 10.4477 2.44772 10 3 10Z"
                        fill="#F59E0B"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M9.99995 0C10.4537 0 10.8505 0.305483 10.9667 0.744107L12.1459 5.19893L15.4997 7.13381C15.8092 7.31241 15.9999 7.64262 15.9999 8C15.9999 8.35738 15.8092 8.6876 15.4997 8.86619L12.1459 10.8011L10.9667 15.2559C10.8505 15.6945 10.4537 16 9.99995 16C9.54622 16 9.14935 15.6945 9.03324 15.2559L7.85402 10.8011L4.50027 8.86618C4.19072 8.68759 4 8.35738 4 8C4 7.64262 4.19072 7.31241 4.50027 7.13382L7.85402 5.19893L9.03324 0.744107C9.14935 0.305483 9.54622 0 9.99995 0Z"
                        fill="#F59E0B"
                      />
                    </svg>
                    <div className="ml-1">{plan.tag}</div>
                  </div>
                )}
              </div>
              <p
                className={`text-5xl  font-bold mt-7 mb-3 ${
                  plan.highlight ? "text-white" : "text-color"
                }`}
              >
                <span> {plan.price}</span>
                <span className="text-base font-normal"> /mo</span>
              </p>
              <p
                className={`taxes ${
                  plan.highlight ? "text-white" : "text-[#aaaaaa]"
                }`}
              >
                +Taxes
              </p>
              <p
                className={`mt-2  text-md  ${
                  plan.highlight ? "text-white" : "text-para-color"
                }`}
              >
                Everything you need to kickstart your online teaching business
              </p>
            </div>

            {/* <button
              className={`w-full py-2 mt-4 rounded-full border font-medium text-sm ${
                plan.highlight
                  ? "bg-white text-blue-900"
                  : "border-blue-900 text-blue-900"
              }`}
            >
              Get Started
            </button> */}
            <div className="w-full pt-3 pb-3">
              {plan.highlight ? (
                <SlideButton
                  p="md:px-3 md:py-1"
                  className="w-full"
                  color="white"
                >
                  Get Started
                </SlideButton>
              ) : (
                <SlideButton p="md:px-3 md:py-1" className="w-full ">
                  Get Started
                </SlideButton>
              )}
            </div>

            <div className="ml-3"></div>

            <ul className="mt-6 text-md  space-y-2 w-full text-left">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex  items-center gap-2">
                  <span>✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
