"use client";

import React from "react";

interface IProps {
  children: React.JSX.Element | string;
  color?: string; // default text color
  hoverColor?: string; // text color on hover
  className?: string;
  p?: string;
  bg?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export default function SlideButton({
  children,
  color = "#09256B",
  hoverColor = "#ffffff", // default hover text color
  className = "",
  bg = "#09256B",
  p = "md:px-9 md:py-3 px-5 py-2",
  onClick,
  disabled = false,
}: IProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={` ${p} relative cursor-pointer inline-block 
         text-base 
         md:text-2xl 
        font-semibold rounded-full group border-1 overflow-hidden 
        transition-colors duration-300 ease-in-out ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      style={{
        color,
        borderColor: color,
        borderWidth: "2px",
      }}
    >
      {/* Sliding background */}
      <span
        aria-hidden="true"
        className="absolute text-black inset-0 z-0 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out"
        style={{
          backgroundColor: bg, // dynamic background color
        }}
      />

      {/* Text */}
      <span
        className="relative z-10 transition-colors duration-300 ease-in-out"
        style={{
          color,
        }}
      >
        {children}
      </span>

      <style jsx>{`
        button:hover {
          border-color: ${bg} !important;
        }
        button:hover span.relative {
          color: ${hoverColor} !important;
        }
      `}</style>
    </button>
  );
}
