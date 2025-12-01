import HeaderWithMarquee from "@components/nav-marque";
import { FUNCTIONS } from "api/endpoints";
import { getCourse } from "api/course";
import { getPrice } from "api/price";
import { Course } from "interfaces/course";
import CourseDetails from "./course-details";
import Footer from "@components/footer";
import { getMarque } from "api/home";

interface IProps {
  params: Promise<{ id: string }>
}

export default async function CoursePage({
  params,
}: IProps) {
  const { id } = await params;
  const courses = await getCourse<Course[]>(FUNCTIONS.course.getCourses);
  const marque = await getMarque()

  const childCourses = courses.filter(course => {
    const parentField = course.customfields.find(f => f.shortname === "parentid");
    return parentField?.value === id;
  });
  const course = courses?.find(c => c.id == +id)
  const prices = await getPrice((childCourses.length?childCourses:[course!]).map(c => c.id));

  return (
    <>
      <HeaderWithMarquee marque={marque} />
      <CourseDetails course={course} childCourses={childCourses} prices={prices} />
      <Footer />
    </>
  );
}
