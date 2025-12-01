"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./testimonial.module.css";
import { Testimonial } from "interfaces/home";
import Link from "next/link";
import Tabs from "./Tabs";

// Type for a single testimonial
// type Testimonial = {
//   name: string;
//   title: string;
//   image: string;
//   text: string;
//   linkedin?: string;
//   youtube?: string;
// };

// const testimonials: Testimonial[] = [
//   {
//     name: "Pratik Raj",
//     title: "CFA Level II Candidate",
//     image: "/images/testi.png",
//     text: "I was struggling to grasp CFA concepts until I joined SSEI. Sanjay Sir’s way of explaining complex topics with relatable examples made all the difference. I cleared Level I with confidence and clarity!",
//     linkedin: "#",
//     youtube: "#",
//   },
//   {
//     name: "Anita Sharma",
//     title: "CFA Level I Candidate",
//     image: "/images/testi2.png",
//     text: "I was struggling to grasp CFA concepts until I joined SSEI. Sanjay Sir’s way of explaining complex topics with relatable examples made all the difference. I cleared Level I with confidence and clarity!",
//   },
//   {
//     name: "Rohan Mehta",
//     title: "Finance Student",
//     image: "/images/testi3.png",
//     text: "I was struggling to grasp CFA concepts until I joined SSEI. Sanjay Sir’s way of explaining complex topics with relatable examples made all the difference. I cleared Level I with confidence and clarity!",
//   },
// ];

interface IProps {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({ testimonials }: IProps) {





   const tabData = [
      {
        label: "All",
        content: (
       <TestimonialContentTab testimonials={testimonials} />
      
  
        ),
      },
      {
        label: "CA",
        content: (
       <TestimonialContentTab testimonials={testimonials} />
  
        ),
      },
      {
        label: "CFA",
        content: (
       <TestimonialContentTab testimonials={testimonials} />
  
        ),
      },
    
       {
        label: "FRM",
        content: (
       <TestimonialContentTab testimonials={testimonials} />
  
        ),
      },
    ];

 
  return (
    <>
      {/* mobile view  */}
     

      {/* desktop view  */}
      <div className="bg-[#dcc196]  m-auto   py-30">
        <div className="container md:w-[90%] mx-auto">
          <h2 className=" text-color md:text-[48px] text-color text-3xl  font-bold text-center">
            What Our Students Say
          </h2>
          <p className="md:text-2xl text-lg font-bold text-center mt-3 mb-5">
            Join thousands of successful finance professionals who started their
            journey with SSEI. Here’s what a few of them have to say
          </p>
        <Tabs  customClass='bg-[#9C6232] border-[#475569]' tabs={tabData} />
         
        </div>
      </div>
    </>
  );
}

type TestimonialContentProps = {
  testimonial: Testimonial;
};


function TestimonialContentMobile({ testimonial }: TestimonialContentProps) {
  return (
    <div className="flex flex-col items-center p-6 rounded-md ">
      <div className="relative w-[200px] h-[200px] flex-shrink-0">
        <Image
          src={"/images/testi.png"}
          alt={"testimonial.name"}
          layout="fill"
          objectFit="cover"
          className="rounded-md"
        />
      </div>
      <div className="flex-1 justify-center text-center self-center flex flex-col">
        <div className="flex justify-center mt-6">
          <h3 className="font-semibold self-center text-xl">
            {testimonial.user_name}
          </h3>
          <p className="text-md self-center ml-5 color-primary font-bold">
            {testimonial.comment}
          </p>
        </div>
        <p className="text-para mt-4 text-base mb-2">“{testimonial.comment}”</p>
        <div className="flex justify-center mt-2">
          <div className="relative w-9 h-9">
            <Image
              src="/svg/linkdin.svg"
              alt="LinkedIn"
              fill
              className="rounded-md object-contain"
            />
          </div>
          <div className="ml-4 relative w-10 h-10">
            <Image
              src="/svg/Youtube.svg"
              alt="YouTube"
              fill
              className="rounded-md object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function TestimonialContent({ testimonial }: TestimonialContentProps) {
  return (
    <div className="p-5 flex flex-col md:flex-row gap-6 h-full rounded-md shadow-lg">
      <div className="relative w-[200px] h-[200px] flex-shrink-0">
        <Image
          src={"/images/testi.png"}
          alt={testimonial.user_name}
          layout="fill"
          objectFit="cover"
          className="rounded-md"
        />
      </div>

      <div className="flex-1 self-center flex flex-col">
        <div className="flex">
          <h3 className="font-semibold self-center text-xl">
            {testimonial.user_category}
          </h3>
          <p className="text-md self-center ml-5 color-primary font-bold">
            {testimonial.user_name}
          </p>
        </div>
        <p className="text-para mt-4 text-base mb-2">“{testimonial.comment}”</p>
        <div className="flex mt-2">
          <div className="relative w-9 h-9">
            <Link href={testimonial.linkedin_link}>
              <Image
                src="/svg/linkdin.svg"
                alt="LinkedIn"
                fill
                className="rounded-md object-contain"
              />
            </Link>
          </div>
          <div className="ml-4 relative w-10 h-10">
            <Link href={testimonial.youtube_link}>
              <Image
                src="/svg/Youtube.svg"
                alt="YouTube"
                fill
                className="rounded-md object-contain"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


type TestimonialContentPropsTab = {
 
    
      testimonials:Testimonial[];
};

function TestimonialContentTab({ testimonials}: TestimonialContentPropsTab) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [animating, setAnimating] = useState<boolean>(false);
  const [nextIndex, setNextIndex] = useState<number>(activeIndex);
    const next = () => {
    if (animating) return;
    setNextIndex((activeIndex + 1) % testimonials.length);
    setAnimating(true);
  };

  const prev = () => {
    if (animating) return;
    setNextIndex(activeIndex === 0 ? testimonials.length - 1 : activeIndex - 1);
    setAnimating(true);
  };

  
  const onAnimationEnd = () => {
    setActiveIndex(nextIndex);
    setAnimating(false);
  };
   const smallCardsIndexes = testimonials
    .map((_, idx) => idx)
    .filter((idx) => idx !== activeIndex);

  return (
      <>
       {/* mobile view  */}
      <div className="bg-[#dcc196] md:hidden block">
       

  

        <div className="flex justify-center">
          {/* Testimonial area */}
          <div className="flex flex-col md:flex-row md:items-center gap-6 w-full max-w-md">
            {/* Big active card */}
            <div
              className="relative w-full rounded-md flex-shrink-0"
              onAnimationEnd={() => animating && onAnimationEnd()}
            >
              {/* Slide out */}
              <div
                className={`absolute top-0 left-0 w-full h-full ${
                  animating ? styles.animateSlideOutLeft : ""
                } z-10`}
                style={{ pointerEvents: animating ? "none" : "auto" }}
              >
                <TestimonialContentMobile
                  testimonial={testimonials[activeIndex]}
                />
              </div>

              {/* Slide in */}
              <div
                className={`top-0 left-0 w-full h-full ${
                  animating ? styles.animateSlideInRight : "hidden"
                } z-20`}
                style={{ pointerEvents: animating ? "auto" : "none" }}
              >
                <TestimonialContentMobile
                  testimonial={testimonials[nextIndex]}
                />
              </div>

              {/* Static fallback */}
              {!animating && (
                <div className="relative w-full h-full z-10">
                  <TestimonialContentMobile
                    testimonial={testimonials[activeIndex]}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex justify-center mb-6">
          {/* <div className="bg-gray md:w-[90%] w-[80%] h-px self-center ml-10"></div> */}
          <div className="flex">
            <button
              onClick={prev}
              className="text-3xl ml-6 cursor-pointer text-para-color"
              disabled={animating}
            >
              <div className="relative w-9 h-9">
                <Image
                  src="/svg/arroPrev.svg"
                  alt="Previous"
                  fill
                  className="rounded-md object-contain"
                />
              </div>
            </button>
            <button
              onClick={next}
              className="text-3xl cursor-pointer text-para-color ml-2 md:ml-4 mr-4"
              disabled={animating}
            >
              <div className="relative w-9 h-9">
                <Image
                  src="/svg/arroNext.svg"
                  alt="Next"
                  fill
                  className="rounded-md object-contain"
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* desktop View */}
      <div className="hidden md:block">
 <div className="flex   justify-between mb-6">
            <div className="bg-gray md:w-[90%] w-[80%] h-px self-center ml-10"></div>
            <div className="flex">
              <button
                onClick={prev}
                className="text-3xl ml-6 cursor-pointer text-para-color"
                disabled={animating}
              >
                <div className="relative w-9 h-9">
                  <Image
                    src="/svg/arroPrev.svg"
                    alt="Previous"
                    fill
                    className="rounded-md object-contain"
                  />
                </div>
              </button>
              <button
                onClick={next}
                className="text-3xl cursor-pointer text-para-color ml-2 md:ml-4 mr-4"
                disabled={animating}
              >
                <div className="relative w-9 h-9">
                  <Image
                    src="/svg/arroNext.svg"
                    alt="Next"
                    fill
                    className="rounded-md object-contain"
                  />
                </div>
              </button>
            </div>
          </div>
          <div>
            {/* Testimonial area */}
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              {/* Big active card */}
              <div
                className="relative w-full md:w-[700px] min-h-[250px] md:h-[250px] rounded-md overflow-hidden flex-shrink-0"
                onAnimationEnd={() => animating && onAnimationEnd()}
              >
                {/* Slide out */}
                <div
                  className={`absolute top-0 left-0 w-full h-full ${
                    animating ? styles.animateSlideOutLeft : ""
                  } z-10`}
                  style={{ pointerEvents: animating ? "none" : "auto" }}
                >
                  <TestimonialContent testimonial={testimonials[activeIndex]} />
                </div>

                {/* Slide in */}
                <div
                  className={`absolute top-0 left-0 w-full h-full ${
                    animating ? styles.animateSlideInRight : "hidden"
                  } z-20`}
                  style={{ pointerEvents: animating ? "auto" : "none" }}
                >
                  <TestimonialContent testimonial={testimonials[nextIndex]} />
                </div>

                {/* Static fallback */}
                {!animating && (
                  <div className="relative w-full h-full z-10">
                    <TestimonialContent
                      testimonial={testimonials[activeIndex]}
                    />
                  </div>
                )}
              </div>

              {/* Small cards (only show on md+) */}
              <div className="hidden md:flex gap-6 flex-shrink-0 z-30">
                {smallCardsIndexes.map((idx, id) => (
                  <div
                    key={id}
                    className="relative w-[200px] h-[200px] rounded-md overflow-hidden cursor-pointer"
                    onClick={() => {
                      if (!animating && idx !== activeIndex) {
                        setNextIndex(idx);
                        setAnimating(true);
                      }
                    }}
                  >
                    <Image
                      src={"/images/testi.png"}
                      alt={testimonials[idx].user_name}
                      layout="fill"
                      objectFit="cover"
                      className="rounded-md"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
      </div>
    
    </>
  );
}
