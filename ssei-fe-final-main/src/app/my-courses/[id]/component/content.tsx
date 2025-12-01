"use client"
import { ICourseContent } from "interfaces/course";
import { useParams } from "next/navigation";
import { useMemo, useEffect, useState } from "react";
import { useQueryString } from "utils/use-query";
import Module from "./modules";
import CourseTabs from "./CourseTab";
import CourseContentSidebar from "./CourseContentSidebar";
import { Course } from "interfaces/course";
import useAuthCheck from "utils/useAuthCheck";

const CourseContent = ({ sections, course }: { sections: ICourseContent[], course: Course }) => {
  const firstSection = getSection(sections)
  const [sectionId, setSectionId] = useQueryString('section', firstSection!.id)
  const [isDesktop, setIsDesktop] = useState(false)
  const siteInfo = useAuthCheck()
  console.log(siteInfo)

  function getSection(sections: ICourseContent[]) {
    return sections.find(s => s.modules.length)
  }

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024)
    }
    checkDesktop()
    window.addEventListener('resize', checkDesktop)
    return () => window.removeEventListener('resize', checkDesktop)
  }, [])

  const section = useMemo(() => sections.find(s => s.id == sectionId), [sectionId, sections])
  const [moduleId, setModuleId] = useQueryString('module', firstSection?.modules[0].id)
  const activeModule = useMemo(() => section?.modules.find(m => m.id == moduleId), [moduleId, section])
  const { id } = useParams();
  // const isVideo = ['application/x-mpegURL', 'video/mp4', 'application/dash+xml']
  //   .includes(activeModule?.contents?.[0]?.mimetype ?? '');

  const videoContainerStyle = isDesktop ? {
    height: 'calc(100vh - 140px)',
    maxHeight: '680px',
    minHeight: '480px',
    paddingBottom: '0',
    overflow: 'visible',
  } : {
    height: 'auto',
  }

  return (
    <main className="flex flex-col">
      {/* Video and Sidebar Row */}
      <div className="flex flex-col lg:flex-row w-full">
        {/* Video Section - Left side */}
        <div className="w-full lg:w-[80%] lg:pb-0">
          {/* Video container - responsive aspect ratio on mobile, fixed height on desktop */}
          <div
            className="relative w-full bg-black aspect-video lg:aspect-auto overflow-visible"
            style={videoContainerStyle}
          >
            {activeModule && (
              <div className="absolute inset-0 w-full h-full overflow-visible">
                <Module courseId={id! as unknown as number} module={activeModule} />
              </div>
            )}
          </div>
        </div>

        {/* Sidebar - Right side, fixed height matching video */}
        <div 
          className="hidden lg:block w-full lg:w-[20%]"
          style={{
            height: 'calc(100vh - 140px)',
            maxHeight: '680px',
          }}
        >
          <CourseContentSidebar
            sections={sections}
            setModule={(module, sectionId) => {
              setSectionId(sectionId);
              setModuleId(module.id, { section: sectionId });
            }}
          />
        </div>
      </div>

      {/* Course Tabs - Full width below video and sidebar */}
      <div className="w-full relative z-10 bg-white">
        {activeModule && (
          <CourseTabs
            course={course}
            activeModule={activeModule}
            sections={sections}
            setSectionId={setSectionId}
            setModuleId={setModuleId}
          />
        )}
      </div>
    </main>
  );
};

export default CourseContent;
