// app/cart/page.tsx
"use client";

import { useCartStore  } from "utils/useCartStore";
import CartCourseCard from "./CartCourseCard";

interface CartComponentProps {
  handleProceed: (purchase: boolean) => void;
}

export default function CartComponent({ handleProceed }: CartComponentProps) {
  const {item,  } = useCartStore();
  console.log("Cart Item:", item);

  if(!item)  return <div>Cart Is Empty</div>

  return (
    <>
      <div className="px-4 md:px-20 py-20 bg-white">
        <h1 className="text-3xl font-bold mb-2">Cart</h1>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {/* Left: Course Item */}
          <div className="col-span-2">
            <p className="text-lg pb-2 text-color border-b font-bold">
              1 course in cart
            </p>
            <CartCourseCard
              id={item?.id||0}
              imageSrc="/images/course3.png"
              title={item?.name||""}  
              tag="Tag1"
              totalHours="20"
              totalLectures="20"
            />
          </div>

          {/* Right: Total + Coupon */}
          <div className="mt-3">
            <h2 className="text-xl font-semibold mb-2">Total</h2>
            <p className="text-3xl font-bold mb-4">₹{item?.price}</p>

            <button
              onClick={() => handleProceed(true)}
              className="w-full cursor-pointer bg-[#002366] text-white py-2 rounded-full font-medium mb-4"
            >
              Proceed to checkout
            </button>

            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Enter coupon code"
                className="flex-1 border border-gray-400 rounded-full px-4 py-2 text-sm focus:outline-none"
              />
              <button  className="bg-[#002366] text-white px-5 py-2 rounded-full text-sm">
                Apply
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
