import React from "react";

interface IncludedProps {
  img: React.ReactNode;
  title: string;
}

export default function IconText({ img, title }: IncludedProps) {
  return (
    <div className="flex items-start md:items-center">
      <div className="flex-shrink-0 color-primary mt-1 md:mt-0">{img}</div>
      <div className="ml-3 md:ml-4 lg:ml-5">
        <p className="text-sm md:text-lg lg:text-lg xl:text-xl font-bold text-black leading-relaxed">{title}</p>
      </div>
    </div>
  );
}
