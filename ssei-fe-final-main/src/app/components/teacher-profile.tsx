import React from 'react';
import Image from 'next/image';
import { Teacher } from 'interfaces/home';

interface TeacherProfileProps {
    teacher?: Teacher;
    show_section?: boolean;
}

const TeacherProfile: React.FC<TeacherProfileProps> = ({
    teacher,
    show_section = true
}) => {
    if (!show_section) {
        return null;
    }

    // Fallback data when Strapi data is not available
    const fallbackTeacher: Teacher = {
        id: 0,
        documentId: 'fallback',
        name: 'Sanjay Saraf Sir',
        title: '',
        teaching_journey: 'Sanjay Saraf Sir, the Founder and Lead Instructor at Sanjay Saraf Educational Institute (SSEI), began his teaching journey remarkably early. While still in Class X, he charged just ₹75/month for private tuition. This humble beginning in 1994 marked the start of what would become India\'s most respected finance education legacy.',
        educational_qualifications: [
            {
                degree: 'Master of Science in Finance (MS Finance)',
                institution: '',
                honors: 'summa cum laude'
            },
            {
                degree: 'CFA® Charterholder',
                institution: 'CFA Institute, USA',
                honors: ''
            },
            {
                degree: 'Financial Risk Manager (FRM)',
                institution: 'Global Association of Risk Professionals (GARP)',
                honors: ''
            },
            {
                degree: 'Certified International Investment Analyst (CIIA)',
                institution: '',
                honors: ''
            },
            {
                degree: 'Certified Portfolio Manager (CPM)',
                institution: '',
                honors: ''
            },
            {
                degree: 'Certified Treasury Manager (CTM)',
                institution: '',
                honors: ''
            },
            {
                degree: 'Certified Investment Banker (CIB)',
                institution: '',
                honors: ''
            }
        ],
        practical_expertise: [
            {
                title: 'Active Options & Derivatives Trader',
                description: 'applying the same strategies he teaches, tested in live markets trading.'
            },
            {
                title: 'Adviser to Arbitrage Firms',
                description: 'shaping execution discipline and market strategy.'
            },
            {
                title: 'Concepts Stress-Tested in Markets',
                description: 'every formula and framework is tied to real liquidity, margin, and payoff dynamics.'
            }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        publishedAt: new Date().toISOString()
    };

    // Use fallback data if teacher data is not available
    const teacherData = teacher || fallbackTeacher;

    // Log when using fallback data for debugging
    if (!teacher) {
        console.log('TeacherProfile: Using fallback data - Strapi teacher data not available');
    }

    const getImageUrl = (image: any) => {
        if (!image) return '/images/teacher-img.png'; // Using existing image as fallback
        return image.url?.startsWith('http') ? image.url : `${process.env.NEXT_PUBLIC_STRAPI_URL}${image.url}`;
    };

    return (
        <section className="py-12 md:py-20 px-4 relative overflow-hidden" style={{
            backgroundImage: `url('/images/teacher-section-bg.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
        }}>
            {/* Background Overlay with dotted pattern */}
            <div className="absolute inset-0 bg-[#09256B] opacity-95"></div>
            <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                backgroundSize: '20px 20px'
            }}></div>
            <div className="max-w-6xl mx-auto relative z-10 mt-8 md:mt-16">
                {/* Section Title */}
                <h2 className="text-3xl md:text-5xl font-bold text-white text-center mb-8 md:mb-12">
                    Meet Sanjay Saraf Sir
                </h2>
                
                <div className="flex lg:flex-row flex-col items-center lg:items-start gap-8">
                    {/* Teacher Image */}
                    <div className="flex max-md:hidden justify-center lg:justify-start flex-shrink-0">
                        <div className="w-100 h-120 relative rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src={getImageUrl(teacherData.profile)}
                                alt={teacherData.profile?.alternativeText || teacherData.name}
                                fill
                                className="object-cover w-full h-full"
                                priority
                            />
                        </div>
                    </div>

                    {/* Teacher Information */}
                    <div className="space-y-6 flex-1 max-w-2xl lg:ml-5">
                        {/* Teaching Journey */}
                        {teacherData.teaching_journey && (
                            <div className="text-white max-md:text-center leading-relaxed">
                                <p className="text-base md:text-lg">
                                    {teacherData.teaching_journey}
                                </p>
                            </div>
                        )}
                        
                        {/* Mobile Image - appears after intro text */}
                        <div className="flex md:hidden justify-center my-6">
                            <div className="w-64 h-80 relative rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src={getImageUrl(teacherData.profile)}
                                    alt={teacherData.profile?.alternativeText || teacherData.name}
                                    fill
                                    className="object-cover w-full h-full"
                                    priority
                                />
                            </div>
                        </div>
                        
                        {/* Educational Qualifications */}
                        {teacherData.educational_qualifications && teacherData.educational_qualifications.length > 0 && (
                            <div className="backdrop-blur-sm rounded-xl p-5 md:p-6 border border-white/90">
                                <h4 className="text-xl md:text-2xl font-bold text-white mb-4 max-md:text-center">
                                    Educational Qualifications
                                </h4>
                                <ul className="space-y-3">
                                    {teacherData.educational_qualifications.map((qual, index) => (
                                        <li key={index} className="text-white flex items-start text-sm md:text-base">
                                            <span className="text-white mr-3 mt-1 flex-shrink-0">•</span>
                                            <div className="flex-1">
                                                <span className="font-semibold">{qual.degree}</span>
                                                {qual.institution && qual.institution.trim() !== '' && (
                                                    <span className="text-white"> | {qual.institution}</span>
                                                )}
                                                {qual.honors && qual.honors.trim() !== '' && (
                                                    <span className="text-white">, {qual.honors}</span>
                                                )}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
                {/* Practical Expertise */}
                {teacherData.practical_expertise && teacherData.practical_expertise.length > 0 && (
                    <div className='w-full my-10 md:my-12'>
                        <h4 className="text-xl md:text-3xl font-bold text-white mb-6 text-center md:text-left px-4 md:px-0">
                            Beyond teaching, Sanjay Sir brings practical market expertise through:
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 px-2 md:px-0">
                            {teacherData.practical_expertise.map((expertise, index) => (
                                <div key={index} className="bg-[#0436A4] backdrop-blur-sm rounded-xl p-3 md:p-6 border border-blue-600/30 hover:bg-blue-800/70 transition-all duration-300">
                                    <h5 className="text-lg md:text-xl font-bold text-white mb-2 text-left md:text-left">
                                        {expertise.title}
                                    </h5>
                                    <p className="text-blue-100 text-sm md:text-base leading-relaxed text-left md:text-left">
                                        {expertise.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default TeacherProfile;