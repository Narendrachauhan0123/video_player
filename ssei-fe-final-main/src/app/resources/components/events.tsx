'use client';

import React from 'react';

export default function EventsAndLibrary() {
    const events = [
        {
            date: '09',
            day: 'Fri',
            monthYear: 'Feb 2024',
            title: 'Event title heading',
            location: 'Location',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.',
            soldOut: true,
        },
        {
            date: '10',
            day: 'Sat',
            monthYear: 'Feb 2024',
            title: 'Event title heading',
            location: 'Location',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.',
        },
        {
            date: '11',
            day: 'Sun',
            monthYear: 'Feb 2024',
            title: 'Event title heading',
            location: 'Location',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.',
        },
    ];

    return (
        <section className="max-w-6xl mx-auto px-6 py-16">
            <p className="text-sm font-medium text-gray-500">Tagline</p>
            <h2 className="text-3xl font-bold mb-2">Events</h2>
            <p className="text-gray-600 mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
                {['View all', 'Category one', 'Category two', 'Category three', 'Category four'].map((cat, i) => (
                    <button key={i} className="text-sm border px-4 py-1 rounded hover:bg-gray-100">
                        {cat}
                    </button>
                ))}
            </div>

            <div className="space-y-6">
                {events.map((event, idx) => (
                    <div key={idx} className="border rounded-lg p-4 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <div className="text-center border-r pr-4">
                                <p className="font-semibold">{event.day}</p>
                                <h3 className="text-2xl font-bold">{event.date}</h3>
                                <p className="text-sm text-gray-500">{event.monthYear}</p>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className="text-lg font-semibold">{event.title}</h4>
                                    {event.soldOut && (
                                        <span className="text-xs bg-gray-300 px-2 py-0.5 rounded-full">Sold out</span>
                                    )}
                                </div>
                                <p className="text-sm text-gray-500 mb-1">{event.location}</p>
                                <p className="text-sm text-gray-600">{event.desc}</p>
                            </div>
                        </div>
                        <button className="border border-black px-4 py-2 text-sm rounded hover:bg-black hover:text-white transition">
                            Save my spot
                        </button>
                    </div>
                ))}
            </div>
        </section>


    );
}
