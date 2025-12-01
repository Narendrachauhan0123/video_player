
import Footer from '@components/footer';
import React from 'react';
import Plans from './components/plans';
import PricingBanner from './components/pricingBanner';
import HeaderWithMarquee from '@components/nav-marque';
import { getMarque } from 'api/home';


export default async function PricingPage() {
    const marque = await getMarque();

    return (
        <main className="bg-white text-black">
            <HeaderWithMarquee marque={marque} />
            <Plans />
            <PricingBanner/>
            <Footer />
        </main>
    );
}
