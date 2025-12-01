"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "utils/useCartStore";

export default function CartDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const {item} = useCartStore()
  const [prevItem, setPrevItem] = useState(item);

  // Auto-open dropdown when item is added
  useEffect(() => {
    if (item && !prevItem) {
      setIsOpen(true);
      // Auto-close after 3 seconds
      setTimeout(() => setIsOpen(false), 3000);
    }
    setPrevItem(item);
  }, [item, prevItem]);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Calculate total items in cart
  const itemCount = item?.quantity || 0;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="cursor-pointer relative flex items-center justify-center leading-none px-1"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Cart"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="flex-shrink-0"
        >
          <path
            d="M1 1H3L3.4 3M5 11H15L19 3H3.4M5 11L3.4 3M5 11L2.70711 13.2929C2.07714 13.9229 2.52331 15 3.41421 15H15M15 15C13.8954 15 13 15.8954 13 17C13 18.1046 13.8954 19 15 19C16.1046 19 17 18.1046 17 17C17 15.8954 16.1046 15 15 15ZM7 17C7 18.1046 6.10457 19 5 19C3.89543 19 3 18.1046 3 17C3 15.8954 3.89543 15 5 15C6.10457 15 7 15.8954 7 17Z"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {/* Cart Item Count Badge */}
        {itemCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {itemCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-64 rounded-xl shadow-xl bg-[#EEEEEE] border border-[#AAAAAA] z-50">
          {item ? (
            <>
              <div className="flex gap-4 items-start"></div>

              <div className="p-4 flex items-center gap-4">
                <div className="relative w-24 h-16 rounded-lg overflow-hidden">
                  <Image
                    src="/images/course3.png"
                    alt="video"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <button className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-black text-xs font-semibold shadow">
                      ▶
                    </button>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{item?.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-lg font-bold">₹{item?.price}</p>
                    <p className="text-xs text-gray-600">Qty: {item?.quantity}</p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <hr className="border-b border-gray-300" />

              <div className="px-4 mt-4 pb-4 flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>₹{(item?.price || 0) * (item?.quantity || 1)}</span>
              </div>

              <div className="px-4 pb-4">
                <Link
                  href="/cart"
                  className="block w-full bg-primary text-white text-center py-2 rounded-full font-bold"
                >
                  Go to cart
                </Link>
              </div>
            </>
          ) : (
            <div className="p-6 text-center">
              <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              <p className="text-gray-600 font-semibold mb-3">Your cart is empty</p>
              <Link
                href="/"
                className="block w-full bg-primary text-white text-center py-2 rounded-full font-bold"
              >
                Browse Courses
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
