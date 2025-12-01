import React from "react";
import Footer from "@components/footer";
import HeaderWithMarquee from "@components/nav-marque";
import { getMockTests } from "api/mock-test";
import MockTestsHero from "app/components/MockTestsHero";
import MockTestsGrid from "app/components/MockTestsGrid";
import { getMarque } from "api/home";

export default async function MockTests() {
    const mockTestsData = await getMockTests(1, 9);
    const marque = await getMarque();

    return (
        <main className="bg-white text-black">
            <HeaderWithMarquee marque={marque} />
            <MockTestsHero />
            <div className="max-lg:px-0 bg-gray-50 px-30">
            <MockTestsGrid initialData={mockTestsData || { data: [], meta: { pagination: { page: 1, pageSize: 9, pageCount: 0, total: 0 } } }} />
            </div>
            <Footer />
        </main>
    );
}