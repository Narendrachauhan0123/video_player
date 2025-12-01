import React from "react";
import Link from "next/link";

interface IProps {
  data?: {
    title?: string;
    description?: string;
    buttons?: {
      label: string;
      href: string;
    }[];
  };
}

const ReadyTake = ({ data }: IProps) => {
  if (!data) return null;

  return (
    <section className="bg-primary py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center">
        {data.title && (
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight">
            {data.title}
          </h2>
        )}
        {data.description && (
          <p className="text-white font-medium sm:font-bold break-words mt-4 sm:mt-6 text-sm sm:text-base md:text-lg max-w-5xl mx-auto leading-relaxed">
            {data.description}
          </p>
        )}
        {data.buttons && data.buttons.length > 0 && (
          <div className="mt-6 sm:mt-8 lg:mt-10">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center max-w-3xl mx-auto">
              {data.buttons.map((button, index) => (
                <Link
                  key={index}
                  href={button.href}
                  className="border-2 border-white text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full transition-all duration-300 text-center inline-block text-sm sm:text-base lg:text-lg hover:bg-white hover:text-black w-full sm:w-auto min-w-[200px] sm:min-w-[220px] whitespace-nowrap"
                >
                  {button.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReadyTake;