import React from "react";
import SlideButton from "@components/SlideButton";

const CoursePreview: React.FC = () => {
  return (
    <section className="bg-[#F8FAFC] py-18 px-6 lg:px-16">
      <div className="container md:w-[90%]  mx-auto  items-center">
        {/* Left Section */}
        <div>
          <h2 className="second-heading font-bold text-gray-900 leading-tight">
            Explore Our Courses,
            <br /> Upgrade When You &apos;re Ready
          </h2>
              <p className="text-black font-bold text-color pt-4 para mt-2">
           Not sure where to start? Try a free preview and experience SSEI’s
            expert-led classes before committing to a full course.
        </p>
       
        </div>
        <div className="flex mt-10">

       
   <div className="mt-8 w-[55%] mr-20 space-y-6">
            <div>
              <h3 className="font-24 text-color  font-semibold ">
                Experience the SSEI Method
              </h3>
              <p className="text-color  text-sm mt-2">
                Get instant access to a preview of our CA, CFA, or FRM content.
                Explore our teaching style and platform quality—completely free
                and with no strings attached.
              </p>
            </div>
               <div className="custom-hr"></div>
            <div>
              <h3 className="font-24 text-color font-semibold ">
                Smooth Upgrades
              </h3>
              <p className="text-color text-sm mt-2">
                Enjoy the preview? Seamlessly upgrade to a full course—choose
                from live classes, recorded sessions, or a hybrid learning model
                that fits your schedule.
              </p>
            </div>
          </div>
        {/* Right Section */}
        <div className="bg-primary w-[45%] text-white rounded-lg p-8 shadow-lg">
          <h3 className="text-lg text-[30px]  font-semibold">
            Start Your Free Preview
          </h3>
          <p className="mt-3  text-gray-200">
            Gain access to premium course previews across multiple programs—
          </p>
          <ul className="mt-4 text-[18px] text-sm mb-7 text-gray-200 font-bold space-y-1">
            <li>No credit card. No commitment. Just learning.</li>
          </ul>
          <SlideButton p = "md:px-9 md:py-3 " className="md:text-[19px]" color="white" > Access Your Free Demo</SlideButton>
         
        </div>
         </div>
      </div>
    </section>
  );
};

export default CoursePreview;
