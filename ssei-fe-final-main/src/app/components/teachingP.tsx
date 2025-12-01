"use client";
import { getTeachingPedagogy, TeachingPedagogyData } from 'api/teaching-pedagogy';
import Image from 'next/image'
import React, { useEffect, useState } from 'react'


export default function TeachingP() {
    const [teachingData, setTeachingData] = useState<TeachingPedagogyData | null>(null);
    const fetch = async () => {
        try {
            const data = await getTeachingPedagogy();
            console.log(data, "Teqaching ")
            setTeachingData(data);
        } catch (error) {
            console.error('Error fetching teaching pedagogy data:', error);
        }
    }
    useEffect(() => {
        fetch();
    }, []);

    // Use Strapi data if available, otherwise fallback to default data
    const data = teachingData;
    const imageUrl = teachingData?.image?.url || '/images/teaching-pead.png';
    const imageAlt = teachingData?.image?.alternativeText || 'Teaching Pedagogy';
    return (
        <div className='flex flex-col justify-center items-center mx-auto container px-4 py-12'>
            <h2 className="text-3xl md:text-3xl lg:text-5xl xl:text-[55px] font-bold text-gray-900 mb-12 text-center">
                {data?.title}
            </h2>
            <div className='flex flex-col lg:flex-row items-center gap-8 lg:gap-12 max-w-7xl'>
                {/* Left side - Image */}
                <div className='w-full lg:w-1/2 h-full flex justify-center'>
                    <Image
                        src={imageUrl}
                        alt={imageAlt}
                        width={900}
                        height={600}
                        className="rounded-lg"
                    />
                </div>

                {/* Right side - Text boxes */}
                <div className='w-full lg:w-1/2 space-y-6'>
                    {/* Substance-First Methodology */}
                    <div className='bg-[#F8FAFC] p-5 rounded-xl'>

                        <h3 className='text-2xl mb-1  font-semibold text-gray-800 '>
                            {data?.methodology?.title}
                        </h3>
                        <div
                            className='text-gray-700 text-md leading-relaxed'
                            dangerouslySetInnerHTML={{
                                __html: data?.methodology?.content || ''
                            }}
                        />
                    </div>

                    {/* Real-World Application */}
                    <div className='bg-[#F8FAFC] p-5 rounded-xl'>

                        <h3 className='text-2xl mb-1  font-semibold text-gray-800 '>
                            {data?.real_world_application?.title}
                        </h3>
                        <div
                            className='text-gray-700 text-md leading-relaxed'
                            dangerouslySetInnerHTML={{
                                __html: data?.real_world_application?.content || ''
                            }}
                        />
                    </div>

                    {/* Comprehensive Support System */}
                    <div className='bg-[#F8FAFC] p-5  rounded-xl'>
                        <h3 className='text-2xl  mb-1 font-semibold text-gray-800  '>
                            {data?.support_system?.title}
                        </h3>
                        <div
                            className='text-gray-700 text-md leading-relaxed'
                            dangerouslySetInnerHTML={{
                                __html: data?.support_system?.content || ''
                            }}
                        />
                    </div>

                    {/* Career-Focused Outcomes */}
                    <div className='bg-[#F8FAFC] p-5  rounded-xl'>

                        <h3 className='text-2xl mb-1  font-semibold text-gray-800 '>
                            {data?.career_outcomes?.title}
                        </h3>
                        <div
                            className='text-gray-700 text-md leading-relaxed'
                            dangerouslySetInnerHTML={{
                                __html: data?.career_outcomes?.content || ''
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}