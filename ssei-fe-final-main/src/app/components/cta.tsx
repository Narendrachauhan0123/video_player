"use client";
import { ICTA } from "interfaces/home";
import Image from "next/image";

interface IProps{
  cta:ICTA
}
export default function CTA({cta}:IProps) {
  return (
    <section className="flex flex-col md:flex-row items-center px-6 py-12 max-w-7xl mx-auto gap-8">
      {/* Text Section */}
      <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
        <div className="space-y-4">
          <h2 className="text-2xl md:text-4xl font-bold">
            {cta.title}
            {/* Empowering Futures Through Innovative Finance Education and
            Personalized Guidance */}
          </h2>
          <p className="text-gray-600">
            {cta.description}
            {/* At SSEI, we believe in nurturing potential through a tailored
            approach to finance education. My mission is to inspire students to
            excel and achieve their career goals in the financial sector. */}
          </p>
        </div>
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2">
        <div className="w-full h-64 md:h-[500px] relative flex items-center justify-center">
          <Image
            src={"/images/video.png"}
            alt="Sample"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
