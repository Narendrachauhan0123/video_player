'use client';
import CustomCTASection from "app/components/custom-cta-section";

import CourseIncludes from "./components/CourseIncludes";
import CourseOverview from "./components/CourseOverview";
import OurRanks from "app/components/our-ranks";
import FAQ from "./components/FAQ";
import { Course } from "interfaces/course";
import { useEffect, useMemo, useState } from "react";
import CourseCard from "./components/CourseCard";
import { Price } from "api/price";
import {  getUserCourses } from "api/course";
import { useAuthStore } from "utils/auth";
import { getHome } from "api/home";
import { HomeContent } from "interfaces/home";
interface IProps {
  course: Course | undefined;
  prices: Price[];
  childCourses: Course[];
}
const SEASONS = [
  "Feb 2026",
  "May 2026",
  "Aug 2026",
  "Nov 2026",
]

const MODES = [
  "Face to Face + Self Paced",
  "Live Online + Self Paced",
  // "Face to face",
  // "Self Paced",
]
const PACKAGES = [
  "Gold",
  "Platinum",
  "Platinum Plus",
]


function findMatchingCourses(courses: Course[], { parentid, packageValue, mode, session }: { parentid: number, packageValue: string, mode: string, session: string }) {
  return courses.filter(course => {
    const fields = Object.fromEntries(
      course.customfields.map(f => [f.shortname, f.value])
    );
    return (
      String(fields.parentid) == String(parentid) &&
      fields.package === packageValue &&
      fields.mode === mode &&
      fields.session === session
    );
  });
}


export default function CourseDetails({ course, childCourses, prices }: IProps) {
  // Determine course image based on course name
  let courseImage = '';
  if (course?.fullname.includes('CA')) {
    courseImage = '/CA-thumbnail.png'
  } else if (course?.fullname.includes('CFA')) {
    courseImage = '/cfa-thumbnail.png'
  } else if (course?.fullname.includes('FRM')) {
    courseImage = '/frm-thumbnail.png'
  } else {
    courseImage = course?.overviewfiles?.[0]?.fileurl || ''
  }

  const [activeCourse, setCourse] = useState(course)
  const [activePrice, setPrice] = useState(prices[0])
  const [season, setSeason] = useState(SEASONS[0])
  const [pkg, setPkg] = useState(PACKAGES[0])
  const [mode, setMode] = useState(MODES[0])
  const [enrolleCourses, setEnrolledCourses] = useState<Course[] | null>(null)
  const { siteInfo } = useAuthStore()

  // console.log({prices})
  // console.log({activeCourse})
  // const [coupons,setCoupons] = useState([])
  
  // // Update display image when course or courseImage changes
  // useEffect(() => {
  //   if (courseImage) {
  //     setDisplayImage(courseImage)
  //   } else if (course?.overviewfiles?.[0]?.fileurl) {
  //     setDisplayImage(course.overviewfiles[0].fileurl)
  //   }
  // }, [course?.overviewfiles?.[0]?.fileurl])
  const [homeContent, setHomeContent] = useState<HomeContent | null>(null);
  useEffect(() => {
    async function getHomeContent() {
      const home = await getHome()
      setHomeContent(home)
    }
    getHomeContent()
  }, [])



  useEffect(() => {
    if(!siteInfo?.userid) return;
    async function getEnrolled() {
      const enrolled = await getUserCourses(siteInfo?.userid.toString())
      setEnrolledCourses(enrolled)
    }
    getEnrolled()
  }, [siteInfo?.userid])

  useEffect(() => {
    if (!course) return;
    const matching = findMatchingCourses(childCourses, {
      parentid: course.id,
      packageValue: pkg,
      mode: mode,
      session: season!
    })
    if (matching.length > 0) {
      setCourse(matching[0])
      setPrice(prices.find(p => p.courseid == matching[0].id)!)
    }

  }, [childCourses, season, prices, pkg, mode, course])

  const alreadyPurchased = useMemo(() => enrolleCourses?.find((c) => c.id == activeCourse?.id), [activeCourse, enrolleCourses])

return <main className="container mx-auto max-w-full mt-4 md:mt-10 px-4 md:px-6 lg:px-8">
    <section className="flex flex-col lg:flex-row px-4 md:px-8 lg:px-16 xl:px-20 py-6 md:py-12 lg:py-16 xl:py-20 rounded-xl bg-primary justify-between items-center md:items-start gap-5 md:gap-8">
      <div className="w-full max-w-3xl lg:w-[65%] mx-auto text-center md:text-left">
        <CourseOverview parentCourse={course} course={activeCourse || course!} />
      </div>
      <div className="flex w-full lg:w-[35%] relative justify-center md:justify-end mx-auto max-w-md">
        <CourseCard courseImage={courseImage} alreadyPurchase={alreadyPurchased} season={season!} pkg={pkg} mode={mode} setSeason={setSeason} setPkg={setPkg} setMode={setMode} seasons={SEASONS} modes={MODES} packages={PACKAGES} price={activePrice} course={activeCourse || course!} />
      </div>
    </section>

    <div className="px-4 md:px-8 lg:px-16 xl:px-20">
      <CourseIncludes parentCourse={course} />
    </div>
    <CustomCTASection />
    <OurRanks
        title={"Inspiring Stories"}
        description="Shake-off all limiting believes and embark on the journey to absolute excellence."
        students={homeContent?.rank_holders?.students || []}

    />
    <FAQ />
  </main>
}