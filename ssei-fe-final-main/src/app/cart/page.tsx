// app/cart/page.tsx
"use client";

import CartComponent from "./component/CartCompo";
// import Image from "next/image";
import HeaderWithMarquee from "@components/nav-marque";
import Footer from "@components/footer";
import { useRouter } from "next/navigation";
import { getMarque, INotice } from "api/home";
import { useState, useEffect } from "react";

export default function CartPage() {
  const [marque, setMarque] = useState<INotice[]>([]);
  const router = useRouter();
  
  useEffect(() => {
    const fetchMarque = async () => {
      try {
        const marqueData = await getMarque();
        setMarque(marqueData || []);
      } catch (error) {
        console.error('Error fetching marquee:', error);
        setMarque([]);
      }
    };
    fetchMarque();
  }, []);

  // const [isPurchase, setIspurchase] = useState(false);
  const handleProceed = () => {
    router.push('/cart/checkout')
    // setIspurchase(purchase);
  };
  return (
    <>
      <HeaderWithMarquee marque={marque} />

      {/* {(isPurchase && <PurchaseOrder />) || ( */}
        <CartComponent handleProceed={handleProceed} />
      {/* )} */}
      <Footer />
    </>
  );
}
