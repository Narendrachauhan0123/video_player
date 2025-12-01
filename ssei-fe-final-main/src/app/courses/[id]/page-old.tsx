// import CourseHeader from './components-old/header';
// import HeaderWithMarquee from '@components/nav-marque';
// import CourseIncludes from './components-old/included';
// import Curriculum from './components-old/curriculum';
// import Footer from '@components/footer';
// import { getCourse } from 'api/course';
// import { FUNCTIONS } from 'api/endpoints';
// import { ICourseContent } from 'interfaces/course';
// interface IProps {
//   params: Promise<{ id: string }>
// }
// export default async function CourseDetail({
//   params,
// }: IProps) {
//   const { id } = await params
//   const contents = await getCourse<ICourseContent[]>(FUNCTIONS.course.getContents, { courseid: id })
//   const items = await getCourse(FUNCTIONS.course.getCourseContentItems, { courseid: id })
//   console.log(items)
//   return (
//     <main>
//       <HeaderWithMarquee />
//       <CourseHeader />
//       <CourseIncludes />
//       <Curriculum contents={contents} />
//       <Footer />
//     </main>
//   );
// }




// {/* Features */ }
// {/* <div className="bg-blue-900 text-white mt-16 rounded-lg p-6 grid md:grid-cols-3 lg:grid-cols-6 gap-6 text-sm">
//   <div className="flex items-center gap-2"><FaVideo /> 20 hours of video lectures</div>
//   <div className="flex items-center gap-2"><FaFileAlt /> 15 articles</div>
//   <div className="flex items-center gap-2"><FaFileDownload /> 130 downloadable resources</div>
//   <div className="flex items-center gap-2"><FaMobileAlt /> Mobile access</div>
//   <div className="flex items-center gap-2"><FaClosedCaptioning /> Closed captions</div>
//   <div className="flex items-center gap-2"><FaCertificate /> Certificate of completion</div>
// </div> */}

// {/* Course Content */ }
// {/* <div className="bg-blue-50 mt-10 rounded-xl p-6">
//   <h2 className="text-2xl font-bold mb-4">Course content</h2>
//   <ul className="divide-y divide-blue-100 text-sm">
//     {courseSections.map((section, index) => (
//       <li key={index} className="py-3 flex justify-between items-center">
//         <span className="font-medium">{section.title}</span>
//         <span className="text-gray-500">{section.lectures} Lectures | {section.duration}</span>
//       </li>
//     ))}
//   </ul>
//   <div className="text-center mt-6">
//     <button className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-500 transition">
//       View All
//     </button>
//   </div>
// </div>
// </section> */}