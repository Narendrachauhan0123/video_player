import React from "react";
import Footer from "@components/footer";
import HeaderWithMarquee from "@components/nav-marque";
import { getMockTestById,  } from "api/mock-test";
import MockTestsHero from "app/components/MockTestsHero";
import MockTestDetailsContent from "./components/MockTestDetailsContent";
import MockTestDetailsSidebar from "./components/MockTestDetailsSidebar";
import { getMarque } from "api/home";
// import MockTestDetailsContent from "./components/MockTestDetailsContent";
// import MockTestDetailsSidebar from "./components/MockTestDetailsSidebar";
// import MockTestsHero from "../components/MockTestsHero";

interface MockTestDetailsPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function MockTestDetailsPage({ params }: MockTestDetailsPageProps) {
    const { id } = await params;
    const mockTestData = await getMockTestById(id);
    const safeMockTestData = mockTestData;
    const marque = await getMarque();

    return (
        <main className="bg-white text-black">
            <HeaderWithMarquee marque={marque} />
            <MockTestsHero />
            {/* Main Content */}
            <section className="py-12  bg-white">
                <div className="container  mx-auto px-4 max-w-7xl">
                    <div className="grid  grid-cols-1 lg:grid-cols-3 gap-8 max-md:!flex max-md:flex-col-reverse">
                        {/* Main Content - Left Column */}
                        {safeMockTestData && <div className="lg:col-span-2">
                            <MockTestDetailsContent mockTest={safeMockTestData} />
                        </div>
                        }
                        {/* Sidebar - Right Column */}
                        {safeMockTestData && <div className="lg:col-span-1">
                            <MockTestDetailsSidebar mockTest={safeMockTestData} />
                        </div>}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}