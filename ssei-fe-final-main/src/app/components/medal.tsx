'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { getMedalData } from '../../api/medal';
import { MedalData } from 'interfaces/medal';

export default function Medal() {
    const [medalData, setMedalData] = useState<MedalData | null>(null);
    const [loading, setLoading] = useState(true);
    const [retryCount, setRetryCount] = useState(0);
    const [, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMedalData = async (retryAttempt = 0) => {
            try {
                setError(null);
                const data = await getMedalData();
                if (data) {
                    // Check if we have partial data (missing achievements)
                    if (data.achievements && data.achievements.length < 9) {
                        console.log('Partial data received, using enhanced fallback');
                        setMedalData({
                            ...data,
                            achievements: [...data.achievements]
                        });
                    } else {
                        setMedalData(data);
                    }
                    setRetryCount(0); // Reset retry count on success
                } else {
                    console.log('No data received from Strapi, using fallback data');
                    setMedalData(null); // This will trigger fallback data
                }
            } catch (error) {
                console.error('Error fetching medal data:', error);
                setError(error instanceof Error ? error.message : 'Unknown error occurred');

                // Retry logic (max 2 retries)
                if (retryAttempt < 2) {
                    console.log(`Retrying fetch... Attempt ${retryAttempt + 1}`);
                    setRetryCount(retryAttempt + 1);
                    setTimeout(() => {
                        fetchMedalData(retryAttempt + 1);
                    }, 1000 * (retryAttempt + 1)); // Exponential backoff
                } else {
                    console.log('Max retries reached, using error fallback data');
                    setMedalData(null); // This will trigger fallback data
                }
            } finally {
                if (retryAttempt === 0 || retryAttempt >= 2) {
                    setLoading(false);
                }
            }
        };

        fetchMedalData();
    }, []);

    // Retry function
    // const handleRetry = () => {
    //     setLoading(true);
    //     setError(null);
    //     setRetryCount(0);
    //     // Trigger re-fetch by updating a dependency
    //     window.location.reload();
    // };

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-12">
                <div className="animate-pulse">
                    <div className="h-64 bg-gray-200 rounded-lg mb-6"></div>
                    <div className="h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
                        ))}
                    </div>
                </div>
                {retryCount > 0 && (
                    <div className="text-center mt-4">
                        <p className="text-sm text-gray-500">Retrying... ({retryCount}/2)</p>
                    </div>
                )}
            </div>
        );
    }

    if (!medalData) {
        return null;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-4 py-8 md:py-12">
        
            {/* Main Awards Ceremony Section */}
            <div className="text-center mb-6 md:mb-8">
                <div className="relative mb-4 md:mb-6">
                    {/* Awards Ceremony Photo */}
                    <div className="relative w-full max-w-sm md:max-w-full mx-auto">
                        <Image
                            src={medalData?.awards_ceremony?.ceremony_image?.url || '/images/award.png'}
                            alt={medalData?.awards_ceremony?.ceremony_image?.alternativeText || 'Awards Ceremony'}
                            className='rounded-lg w-full h-full object-cover'
                            width={500}
                            height={500}
                            onError={(e) => {
                                console.log('Image failed to load, using fallback');
                                e.currentTarget.src = '/images/award.png';
                            }}
                        />
                    </div>
                </div>

                {/* Caption */}
                <div className="max-w-6xl mx-auto px-2 md:px-0">
                    <p className="text-sm md:text-[28px] text-gray-700 font-semibold leading-relaxed">
                        {medalData?.awards_ceremony?.caption}
                    </p>
                </div>
            </div>

            {/* Achievement Panels */}
            <div className="max-w-md md:max-w-7xl mx-auto">
                {/* Desktop Layout: Responsive grid that centers odd numbers */}
                <div className="hidden md:block">
                    {medalData?.achievements && medalData.achievements.length > 0 && medalData.achievements[0] && (
                        <div className="space-y-6">
                            {/* Handle different numbers of medals with proper centering */}
                            {medalData.achievements.length === 1 ? (
                                // Single medal centered
                                <div className="flex justify-center">
                                    <div
                                        className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center w-80 h-48"
                                        style={{
                                            backgroundColor: medalData.achievements[0].background_color || '#F9F5ED',
                                        }}
                                    >
                                        <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                            <Image
                                                src={medalData.achievements[0].icon?.url || '/images/degree.png'}
                                                alt={medalData.achievements[0].icon?.alternativeText || medalData.achievements[0].title}
                                                className='rounded-lg w-full h-full object-contain'
                                                objectFit='contain'
                                                width={500}
                                                height={500}
                                                onError={(e) => {
                                                    console.log(`Achievement icon failed to load for ${medalData.achievements[0].title}, using fallback`);
                                                    if (medalData.achievements[0].title.toLowerCase().includes('gold')) {
                                                        e.currentTarget.src = '/images/gold-medal.png';
                                                    } else if (medalData.achievements[0].title.toLowerCase().includes('silver')) {
                                                        e.currentTarget.src = '/images/silver-meda.png';
                                                    } else {
                                                        e.currentTarget.src = '/images/degree.png';
                                                    }
                                                }}
                                            />
                                        </div>
                                        <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                            {medalData.achievements[0].title}
                                        </h3>
                                    </div>
                                </div>
                            ) : medalData.achievements.length === 2 ? (
                                // 2 medals centered
                                <div className="flex justify-center gap-4 md:gap-6">
                                    {medalData.achievements.map((achievement, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center w-80 h-48"
                                            style={{
                                                backgroundColor: achievement.background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                <Image
                                                    src={achievement.icon?.url || '/images/degree.png'}
                                                    alt={achievement.icon?.alternativeText || achievement.title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                        if (achievement.title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (achievement.title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                {achievement.title}
                                            </h3>
                                        </div>
                                    ))}
                                </div>
                            ) : medalData.achievements.length === 3 ? (
                                // 3 medals in a row
                                <div className="grid grid-cols-3 gap-4 md:gap-6">
                                    {medalData.achievements.map((achievement, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center w-80 h-48"
                                            style={{
                                                backgroundColor: achievement.background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                <Image
                                                    src={achievement.icon?.url || '/images/degree.png'}
                                                    alt={achievement.icon?.alternativeText || achievement.title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                        if (achievement.title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (achievement.title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                {achievement.title}
                                            </h3>
                                        </div>
                                    ))}
                                </div>
                            ) : medalData.achievements.length === 4 ? (
                                // 4 medals in 2x2 grid
                                <div className="grid grid-cols-2 gap-4 md:gap-6">
                                    {medalData.achievements.map((achievement, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center w-80 h-48"
                                            style={{
                                                backgroundColor: achievement.background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                <Image
                                                    src={achievement.icon?.url || '/images/degree.png'}
                                                    alt={achievement.icon?.alternativeText || achievement.title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                        if (achievement.title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (achievement.title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                {achievement.title}
                                            </h3>
                                        </div>
                                    ))}
                                </div>
                            ) : medalData.achievements.length === 5 ? (
                                // 5 medals: 3 on top row, 2 centered on bottom row
                                <>
                                    <div className="grid grid-cols-3 gap-4 md:gap-6">
                                        {medalData.achievements.slice(0, 3).map((achievement, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center"
                                                style={{
                                                    backgroundColor: achievement.background_color || '#F9F5ED',
                                                }}
                                            >
                                                <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                    <Image
                                                        src={achievement.icon?.url || '/images/degree.png'}
                                                        alt={achievement.icon?.alternativeText || achievement.title}
                                                        className='rounded-lg w-full h-full object-contain'
                                                        objectFit='contain'
                                                        width={500}
                                                        height={500}
                                                        onError={(e) => {
                                                            console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                            if (achievement.title.toLowerCase().includes('gold')) {
                                                                e.currentTarget.src = '/images/gold-medal.png';
                                                            } else if (achievement.title.toLowerCase().includes('silver')) {
                                                                e.currentTarget.src = '/images/silver-meda.png';
                                                            } else {
                                                                e.currentTarget.src = '/images/degree.png';
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                    {achievement.title}
                                                </h3>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-center gap-4 md:gap-6">
                                        {medalData.achievements.slice(3, 5).map((achievement, index) => (
                                            <div
                                                key={index + 3}
                                                className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center w-80 h-48"
                                                style={{
                                                    backgroundColor: achievement.background_color || '#F9F5ED',
                                                }}
                                            >
                                                <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                    <Image
                                                        src={achievement.icon?.url || '/images/degree.png'}
                                                        alt={achievement.icon?.alternativeText || achievement.title}
                                                        className='rounded-lg w-full h-full object-contain'
                                                        objectFit='contain'
                                                        width={500}
                                                        height={500}
                                                        onError={(e) => {
                                                            console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                            if (achievement.title.toLowerCase().includes('gold')) {
                                                                e.currentTarget.src = '/images/gold-medal.png';
                                                            } else if (achievement.title.toLowerCase().includes('silver')) {
                                                                e.currentTarget.src = '/images/silver-meda.png';
                                                            } else {
                                                                e.currentTarget.src = '/images/degree.png';
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                    {achievement.title}
                                                </h3>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : medalData.achievements.length === 6 ? (
                                // 6 medals in 3x2 grid
                                <div className="grid grid-cols-3 gap-4 md:gap-6">
                                    {medalData.achievements.map((achievement, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center w-80 h-48"
                                            style={{
                                                backgroundColor: achievement.background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                <Image
                                                    src={achievement.icon?.url || '/images/degree.png'}
                                                    alt={achievement.icon?.alternativeText || achievement.title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                        if (achievement.title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (achievement.title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                {achievement.title}
                                            </h3>
                                        </div>
                                    ))}
                                </div>
                            ) : medalData.achievements.length === 7 ? (
                                // 7 medals: 3 on top row, 3 on middle row, 1 centered on bottom row
                                <>
                                    <div className="grid grid-cols-3 gap-4 md:gap-6">
                                        {medalData.achievements.slice(0, 3).map((achievement, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center"
                                                style={{
                                                    backgroundColor: achievement.background_color || '#F9F5ED',
                                                }}
                                            >
                                                <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                    <Image
                                                        src={achievement.icon?.url || '/images/degree.png'}
                                                        alt={achievement.icon?.alternativeText || achievement.title}
                                                        className='rounded-lg w-full h-full object-contain'
                                                        objectFit='contain'
                                                        width={500}
                                                        height={500}
                                                        onError={(e) => {
                                                            console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                            if (achievement.title.toLowerCase().includes('gold')) {
                                                                e.currentTarget.src = '/images/gold-medal.png';
                                                            } else if (achievement.title.toLowerCase().includes('silver')) {
                                                                e.currentTarget.src = '/images/silver-meda.png';
                                                            } else {
                                                                e.currentTarget.src = '/images/degree.png';
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                    {achievement.title}
                                                </h3>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 md:gap-6">
                                        {medalData.achievements.slice(3, 6).map((achievement, index) => (
                                            <div
                                                key={index + 3}
                                                className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center"
                                                style={{
                                                    backgroundColor: achievement.background_color || '#F9F5ED',
                                                }}
                                            >
                                                <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                    <Image
                                                        src={achievement.icon?.url || '/images/degree.png'}
                                                        alt={achievement.icon?.alternativeText || achievement.title}
                                                        className='rounded-lg w-full h-full object-contain'
                                                        objectFit='contain'
                                                        width={500}
                                                        height={500}
                                                        onError={(e) => {
                                                            console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                            if (achievement.title.toLowerCase().includes('gold')) {
                                                                e.currentTarget.src = '/images/gold-medal.png';
                                                            } else if (achievement.title.toLowerCase().includes('silver')) {
                                                                e.currentTarget.src = '/images/silver-meda.png';
                                                            } else {
                                                                e.currentTarget.src = '/images/degree.png';
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                    {achievement.title}
                                                </h3>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-center">
                                        <div
                                            className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center w-80 h-48"
                                            style={{
                                                backgroundColor: medalData.achievements[6].background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                <Image
                                                    src={medalData.achievements[6].icon?.url || '/images/degree.png'}
                                                    alt={medalData.achievements[6].icon?.alternativeText || medalData.achievements[6].title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${medalData.achievements[6].title}, using fallback`);
                                                        if (medalData.achievements[6].title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (medalData.achievements[6].title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                {medalData.achievements[6].title}
                                            </h3>
                                        </div>
                                    </div>
                                </>
                            ) : medalData.achievements.length === 8 ? (
                                // 8 medals in 4x2 grid
                                <div className="grid grid-cols-4 gap-4 md:gap-6">
                                    {medalData.achievements.map((achievement, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center w-80 h-48"
                                            style={{
                                                backgroundColor: achievement.background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                <Image
                                                    src={achievement.icon?.url || '/images/degree.png'}
                                                    alt={achievement.icon?.alternativeText || achievement.title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                        if (achievement.title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (achievement.title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                {achievement.title}
                                            </h3>
                                        </div>
                                    ))}
                                </div>
                            ) : medalData.achievements.length === 9 ? (
                                // 9 medals in 3x3 grid
                                <div className="grid grid-cols-3 gap-4 md:gap-6">
                                    {medalData.achievements.map((achievement, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center w-80 h-48"
                                            style={{
                                                backgroundColor: achievement.background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                <Image
                                                    src={achievement.icon?.url || '/images/degree.png'}
                                                    alt={achievement.icon?.alternativeText || achievement.title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                        if (achievement.title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (achievement.title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                {achievement.title}
                                            </h3>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                // Fallback for any other number
                                <div className="grid grid-cols-3 gap-4 md:gap-6">
                                    {medalData.achievements.map((achievement, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-3 justify-center items-center rounded-lg p-4 text-center w-80 h-48"
                                            style={{
                                                backgroundColor: achievement.background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-20 h-20 mx-auto mb-2 relative flex-shrink-0">
                                                <Image
                                                    src={achievement.icon?.url || '/images/degree.png'}
                                                    alt={achievement.icon?.alternativeText || achievement.title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                        if (achievement.title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (achievement.title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-sm lg:text-lg text-center font-semibold text-gray-800 mb-0">
                                                {achievement.title}
                                            </h3>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Mobile Layout: Responsive grid that centers odd numbers */}
                <div className="md:hidden">
                    {medalData?.achievements && medalData.achievements.length > 0 && medalData.achievements[0] && (
                        <div className="space-y-3">
                            {/* Handle different numbers of medals */}
                            {medalData.achievements.length === 1 ? (
                                // Single medal centered
                                <div className="flex justify-center">
                                    <div
                                        className="flex flex-col gap-2 justify-center items-center rounded-lg p-3 text-center w-40 h-32"
                                        style={{
                                            backgroundColor: medalData.achievements[0].background_color || '#F9F5ED',
                                        }}
                                    >
                                        <div className="w-12 h-12 mx-auto mb-1 relative flex-shrink-0">
                                            <Image
                                                src={medalData.achievements[0].icon?.url || '/images/degree.png'}
                                                alt={medalData.achievements[0].icon?.alternativeText || medalData.achievements[0].title}
                                                className='rounded-lg w-full h-full object-contain'
                                                objectFit='contain'
                                                width={500}
                                                height={500}
                                                onError={(e) => {
                                                    console.log(`Achievement icon failed to load for ${medalData.achievements[0].title}, using fallback`);
                                                    if (medalData.achievements[0].title.toLowerCase().includes('gold')) {
                                                        e.currentTarget.src = '/images/gold-medal.png';
                                                    } else if (medalData.achievements[0].title.toLowerCase().includes('silver')) {
                                                        e.currentTarget.src = '/images/silver-meda.png';
                                                    } else {
                                                        e.currentTarget.src = '/images/degree.png';
                                                    }
                                                }}
                                            />
                                        </div>
                                        <h3 className="text-xs text-center font-semibold text-gray-800 mb-0 leading-tight">
                                            {medalData.achievements[0].title}
                                        </h3>
                                    </div>
                                </div>
                            ) : medalData.achievements.length === 3 ? (
                                // 3 medals: 2 on top row, 1 centered below
                                <>
                                    <div className="grid grid-cols-2 gap-3">
                                        {medalData.achievements.slice(0, 2).map((achievement, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-col gap-2 justify-center items-center rounded-lg p-3 text-center w-40 h-32"
                                                style={{
                                                    backgroundColor: achievement.background_color || '#F9F5ED',
                                                }}
                                            >
                                                <div className="w-12 h-12 mx-auto mb-1 relative flex-shrink-0">
                                                    <Image
                                                        src={achievement.icon?.url || '/images/degree.png'}
                                                        alt={achievement.icon?.alternativeText || achievement.title}
                                                        className='rounded-lg w-full h-full object-contain'
                                                        objectFit='contain'
                                                        width={500}
                                                        height={500}
                                                        onError={(e) => {
                                                            console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                            if (achievement.title.toLowerCase().includes('gold')) {
                                                                e.currentTarget.src = '/images/gold-medal.png';
                                                            } else if (achievement.title.toLowerCase().includes('silver')) {
                                                                e.currentTarget.src = '/images/silver-meda.png';
                                                            } else {
                                                                e.currentTarget.src = '/images/degree.png';
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                <h3 className="text-xs text-center font-semibold text-gray-800 mb-0 leading-tight">
                                                    {achievement.title}
                                                </h3>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-center">
                                        <div
                                            className="flex flex-col gap-2 justify-center items-center rounded-lg p-3 text-center w-40 h-32"
                                            style={{
                                                backgroundColor: medalData.achievements[2].background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-1 relative flex-shrink-0">
                                                <Image
                                                    src={medalData.achievements[2].icon?.url || '/images/degree.png'}
                                                    alt={medalData.achievements[2].icon?.alternativeText || medalData.achievements[2].title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${medalData.achievements[2].title}, using fallback`);
                                                        if (medalData.achievements[2].title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (medalData.achievements[2].title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-xs text-center font-semibold text-gray-800 mb-0 leading-tight">
                                                {medalData.achievements[2].title}
                                            </h3>
                                        </div>
                                    </div>
                                </>
                            ) : medalData.achievements.length === 5 ? (
                                // 5 medals: 2x2 grid + 1 centered below
                                <>
                                    <div className="grid grid-cols-2 gap-3">
                                        {medalData.achievements.slice(0, 4).map((achievement, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-col gap-2 justify-center items-center rounded-lg p-3 text-center w-40 h-32"
                                                style={{
                                                    backgroundColor: achievement.background_color || '#F9F5ED',
                                                }}
                                            >
                                                <div className="w-12 h-12 mx-auto mb-1 relative flex-shrink-0">
                                                    <Image
                                                        src={achievement.icon?.url || '/images/degree.png'}
                                                        alt={achievement.icon?.alternativeText || achievement.title}
                                                        className='rounded-lg w-full h-full object-contain'
                                                        objectFit='contain'
                                                        width={500}
                                                        height={500}
                                                        onError={(e) => {
                                                            console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                            if (achievement.title.toLowerCase().includes('gold')) {
                                                                e.currentTarget.src = '/images/gold-medal.png';
                                                            } else if (achievement.title.toLowerCase().includes('silver')) {
                                                                e.currentTarget.src = '/images/silver-meda.png';
                                                            } else {
                                                                e.currentTarget.src = '/images/degree.png';
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                <h3 className="text-xs text-center font-semibold text-gray-800 mb-0 leading-tight">
                                                    {achievement.title}
                                                </h3>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-center">
                                        <div
                                            className="flex flex-col gap-2 justify-center items-center rounded-lg p-3 text-center w-40 h-32"
                                            style={{
                                                backgroundColor: medalData.achievements[4].background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-1 relative flex-shrink-0">
                                                <Image
                                                    src={medalData.achievements[4].icon?.url || '/images/degree.png'}
                                                    alt={medalData.achievements[4].icon?.alternativeText || medalData.achievements[4].title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${medalData.achievements[4].title}, using fallback`);
                                                        if (medalData.achievements[4].title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (medalData.achievements[4].title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-xs text-center font-semibold text-gray-800 mb-0 leading-tight">
                                                {medalData.achievements[4].title}
                                            </h3>
                                        </div>
                                    </div>
                                </>
                            ) : medalData.achievements.length === 7 ? (
                                // 7 medals: 2x3 grid + 1 centered below
                                <>
                                    <div className="grid grid-cols-2 gap-3">
                                        {medalData.achievements.slice(0, 6).map((achievement, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-col gap-2 justify-center items-center rounded-lg p-3 text-center w-40 h-32"
                                                style={{
                                                    backgroundColor: achievement.background_color || '#F9F5ED',
                                                }}
                                            >
                                                <div className="w-12 h-12 mx-auto mb-1 relative flex-shrink-0">
                                                    <Image
                                                        src={achievement.icon?.url || '/images/degree.png'}
                                                        alt={achievement.icon?.alternativeText || achievement.title}
                                                        className='rounded-lg w-full h-full object-contain'
                                                        objectFit='contain'
                                                        width={500}
                                                        height={500}
                                                        onError={(e) => {
                                                            console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                            if (achievement.title.toLowerCase().includes('gold')) {
                                                                e.currentTarget.src = '/images/gold-medal.png';
                                                            } else if (achievement.title.toLowerCase().includes('silver')) {
                                                                e.currentTarget.src = '/images/silver-meda.png';
                                                            } else {
                                                                e.currentTarget.src = '/images/degree.png';
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                <h3 className="text-xs text-center font-semibold text-gray-800 mb-0 leading-tight">
                                                    {achievement.title}
                                                </h3>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-center">
                                        <div
                                            className="flex flex-col gap-2 justify-center items-center rounded-lg p-3 text-center w-40 h-32"
                                            style={{
                                                backgroundColor: medalData.achievements[6].background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-1 relative flex-shrink-0">
                                                <Image
                                                    src={medalData.achievements[6].icon?.url || '/images/degree.png'}
                                                    alt={medalData.achievements[6].icon?.alternativeText || medalData.achievements[6].title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${medalData.achievements[6].title}, using fallback`);
                                                        if (medalData.achievements[6].title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (medalData.achievements[6].title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-xs text-center font-semibold text-gray-800 mb-0 leading-tight">
                                                {medalData.achievements[6].title}
                                            </h3>
                                        </div>
                                    </div>
                                </>
                            ) : medalData.achievements.length === 9 ? (
                                // 9 medals: 2x4 grid + 1 centered below
                                <>
                                    <div className="grid grid-cols-2 gap-3">
                                        {medalData.achievements.slice(0, 8).map((achievement, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-col gap-2 justify-center items-center rounded-lg p-3 text-center w-40 h-32"
                                                style={{
                                                    backgroundColor: achievement.background_color || '#F9F5ED',
                                                }}
                                            >
                                                <div className="w-12 h-12 mx-auto mb-1 relative flex-shrink-0">
                                                    <Image
                                                        src={achievement.icon?.url || '/images/degree.png'}
                                                        alt={achievement.icon?.alternativeText || achievement.title}
                                                        className='rounded-lg w-full h-full object-contain'
                                                        objectFit='contain'
                                                        width={500}
                                                        height={500}
                                                        onError={(e) => {
                                                            console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                            if (achievement.title.toLowerCase().includes('gold')) {
                                                                e.currentTarget.src = '/images/gold-medal.png';
                                                            } else if (achievement.title.toLowerCase().includes('silver')) {
                                                                e.currentTarget.src = '/images/silver-meda.png';
                                                            } else {
                                                                e.currentTarget.src = '/images/degree.png';
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                <h3 className="text-xs text-center font-semibold text-gray-800 mb-0 leading-tight">
                                                    {achievement.title}
                                                </h3>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-center">
                                        <div
                                            className="flex flex-col gap-2 justify-center items-center rounded-lg p-3 text-center w-40 h-32"
                                            style={{
                                                backgroundColor: medalData.achievements[8].background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-1 relative flex-shrink-0">
                                                <Image
                                                    src={medalData.achievements[8].icon?.url || '/images/degree.png'}
                                                    alt={medalData.achievements[8].icon?.alternativeText || medalData.achievements[8].title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${medalData.achievements[8].title}, using fallback`);
                                                        if (medalData.achievements[8].title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (medalData.achievements[8].title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-xs text-center font-semibold text-gray-800 mb-0 leading-tight">
                                                {medalData.achievements[8].title}
                                            </h3>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                // Even numbers: 2, 4, 6, 8 - simple grid
                                <div className="grid grid-cols-2 gap-3">
                                    {medalData.achievements.map((achievement, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-2 justify-center items-center rounded-lg p-3 text-center"
                                            style={{
                                                backgroundColor: achievement.background_color || '#F9F5ED',
                                            }}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-1 relative flex-shrink-0">
                                                <Image
                                                    src={achievement.icon?.url || '/images/degree.png'}
                                                    alt={achievement.icon?.alternativeText || achievement.title}
                                                    className='rounded-lg w-full h-full object-contain'
                                                    objectFit='contain'
                                                    width={500}
                                                    height={500}
                                                    onError={(e) => {
                                                        console.log(`Achievement icon failed to load for ${achievement.title}, using fallback`);
                                                        if (achievement.title.toLowerCase().includes('gold')) {
                                                            e.currentTarget.src = '/images/gold-medal.png';
                                                        } else if (achievement.title.toLowerCase().includes('silver')) {
                                                            e.currentTarget.src = '/images/silver-meda.png';
                                                        } else {
                                                            e.currentTarget.src = '/images/degree.png';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-xs text-center font-semibold text-gray-800 mb-0 leading-tight">
                                                {achievement.title}
                                            </h3>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}