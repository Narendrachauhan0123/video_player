import React from 'react';
import Footer from '@components/footer';
import HeaderWithMarquee from '@components/nav-marque';
import CoursesSection from './components/course';
import { getCourse } from 'api/course';
import { Course } from 'interfaces/course';
import { getMarque } from 'api/home';

// Revalidate this page every 60 seconds (ISR)
export const revalidate = 60;

export default async function CoursesPage() {
    const courses = await getCourse<{courses:Course[]}>();
    const parentCourses = courses.courses.filter(course => {
        const parentField = course.customfields.find(f => f.shortname === 'parentid');
        return !parentField?.value && course.format !== 'site';
    });
    const marque = await getMarque()
    
    return (
        <main className="bg-white text-black">
            <HeaderWithMarquee marque={marque} />
            <CoursesSection courses={parentCourses}/>
            <Footer />
        </main>
    );
}
