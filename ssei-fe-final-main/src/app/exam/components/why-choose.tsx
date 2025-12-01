import { WhyCa } from "interfaces/ca";
import React from "react";

interface WhyChooseProps {
  reasons?: WhyCa[];
  title?: string;
}

export default function WhyChoose({ reasons, title }: WhyChooseProps) {
  return (
    <section className="bg-primary text-white py-8 md:py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-6 md:mb-8 lg:mb-10 text-center md:text-left">
          {title || "Why You Should Choose This Course?"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 lg:gap-5 auto-rows-fr">
          {reasons?.map((reason, index) => (
            <div
              key={index}
              className="border flex items-center border-white/70 px-4 md:px-5 lg:px-6 py-4 md:py-5 rounded-md text-left text-sm md:text-base font-bold letter-wider hover:bg-white/10 transition min-h-[80px] md:min-h-[100px]"
              dangerouslySetInnerHTML={{ __html: reason.content ? reason.content : reason.title ?? "" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}