import SlideButton from "@components/SlideButton";
import Link from "next/link";
import React from "react";
// import SlideButton from "./SlideButton";

const AnyQuestion = () => {
  return (
    <section className="bg-primary py-20 px-2">
      {/* Header */}
      <div className="md:max-w-5xl mx-auto text-center md:px-6">
        <h2 className="text-3xl md:text-5xl text-white font-bold mt-2">
        &ldquo;Building Future Leaders in Finance&rdquo;
        </h2>
<p className="text-white text-md mt-10">With world-class courses, we prepare students to thrive in today’s competitive financial landscape.</p>
        <div className="flex flex-col md:flex-row mt-10 justify-center gap-4 md:gap-0">
        <Link href="/courses" className="md:ml-3">
            <SlideButton  bg='white'  hoverColor='#09256b' color="white" >Explore Our Courses</SlideButton>
          </Link>
          <Link href="/contact-us" className="md:ml-3">
            <SlideButton  bg='white'  hoverColor='#09256b' color="white" >Schedule Consultation</SlideButton>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AnyQuestion;