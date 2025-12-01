// import { Course } from "api/course";

import { Course } from "interfaces/course";

// app/course/CourseOverview.tsx
export default function CourseOverview({parentCourse,course}:{parentCourse:Course | undefined | null ,course:Course}) {

  const description = parentCourse?.customfields.find(f=>f.name == 'description')?.value;
  return (
    <div className="flex-1 text-white rounded-lg">
      <p className="font-bold text-lg md:text-xl">{parentCourse?.fullname}</p>
      <div className="flex mt-2 mb-3 flex-wrap gap-2">
      </div>
      <h2 className="text-2xl md:text-4xl lg:text-4xl xl:text-5xl font-bold mb-2">{course.displayname}</h2>
      <p className="mb-4 text-base md:text-lg lg:text-lg xl:text-xl mt-4 md:mt-8 lg:mt-6 xl:mt-10 font-bold" dangerouslySetInnerHTML={{__html:course.summary}}/>
        {/* The CA Foundation course is the first step in your Chartered Accountancy
        journey, designed to build a strong base in accounting, law, economics,
        and business principles—ideal for students after Class 12.
      </p> */}

      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 lg:gap-10 mt-6">
        <div className="items-center gap-1 text-base md:text-lg font-semibold">
      
        </div>
       
      
      </div>
      <div
  className="p-3 md:p-4 lg:p-5 rounded-lg mt-6 w-full md:w-[95%] lg:w-[85%] xl:w-[80%] bg-[#F1F5F9] prose-content"
  dangerouslySetInnerHTML={{ __html: description }}
></div>
      {/* <ul className="mt-4 list-disc pl-5 space-y-1 text-sm text-blue-100">
        <li>Learn from Sanjay Saraf Sir...</li>
        <li>Access live classes, recorded sessions...</li>
        <li>Personalized guidance and doubt-solving...</li>
      </ul> */}
    </div>
  );
}
