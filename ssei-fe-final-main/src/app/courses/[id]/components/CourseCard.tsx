'use client'
import { Price } from "api/price";
import axios from "axios";
import { Course } from "interfaces/course";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import { useCartStore } from "utils/useCartStore";

interface CustomDropdownProps {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  className?: string;
}

function CustomDropdown({ value, options, onChange, className = "" }: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 md:px-4 py-2 md:py-3 lg:py-2 rounded-full border-2 border-[#09256B] bg-white text-[#09256B] font-medium cursor-pointer text-sm md:text-base lg:text-sm focus:outline-none focus:ring-2 focus:ring-[#09256B] focus:border-transparent transition-all hover:bg-blue-50 flex items-center justify-between"
      >
        <span>{value}</span>
        <svg
          className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 12 12"
        >
          <path fill="#09256B" d="M6 9L1 4h10z" />
        </svg>
      </button>
      
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border-2 border-[#09256B] rounded-xl shadow-lg max-h-60 overflow-auto">
          {options.map((option) => (
            <div
              key={option}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={`px-3 md:px-4 py-2 md:py-3 lg:py-2 cursor-pointer text-sm md:text-base lg:text-sm transition-colors ${
                value === option
                  ? 'bg-[#09256B] text-white font-medium'
                  : 'text-[#09256B] hover:bg-blue-50'
              }`}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface IProps {
  seasons: string[];
  modes: string[];
  packages: string[];
  course: Course;
  price: Price;
  season: string;
  pkg: string;
  mode: string;
  setSeason: (season: string) => void;
  setPkg: (pkg: string) => void;
  setMode: (mode: string) => void;
  alreadyPurchase?: Course | undefined;
  courseImage: string;
}

export default function CourseCard({ alreadyPurchase, seasons, modes, packages, course, price, season, pkg, mode, setSeason, setPkg, setMode, courseImage }: IProps) {
  const { addItem, item, setCoupon } = useCartStore()
  const added = item?.id == course.id
  const router = useRouter()
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  async function applyCoupon(){
      if (!course?.id) return;
      try {
        const { data } = await axios.post(`/next-api/coupons/apply`, {courseId: course?.id,couponCode});
        if (data.success) {
          setAppliedCoupon(data.coupon);
          // Set the coupon in the cart store as well
          setCoupon(data.coupon);
        } else {
          toast.error(data.message || 'Invalid coupon code');
        }
        console.log('Coupons fetched:', data);
      } catch (error) {
        console.error('Error fetching coupons:', error);
        toast.error('Failed to apply coupon');
      }
    }

  return (
    <div className="w-full bg-[#EBF7FF] shadow p-4 md:p- lg:p-4 xl:p-4 rounded-lg">
     <div className="relative w-full h-48 md:h-64 mb-4">
      <Image src={courseImage} alt="Course thumbnail" fill className="object-cover rounded-xl" />
     </div>
      <div className="space-y-3 mb-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <CustomDropdown
            value={season}
            options={seasons}
            onChange={setSeason}
            className="flex-1"
          />
          <CustomDropdown
            value={pkg}
            options={packages}
            onChange={setPkg}
            className="flex-1"
          />
        </div>

        {/* Second Row: Learning Mode */}
        <CustomDropdown
          value={mode}
          options={modes}
          onChange={setMode}
        />
      </div>

      <p className="text-2xl md:text-3xl lg:text-3xl xl:text-4xl mt-5 font-bold mb-3">₹{price?.cost || '0'}</p>
      {alreadyPurchase? <button
        onClick={() => {
          router.push( "/my-courses/"+alreadyPurchase.id )
        }}
        style={{
          borderRadius: "2rem",
          paddingTop: "0.7rem",
          paddingBottom: "0.7rem",
        }}
        className="w-full primary-btn border rounded-2xl py-2 mb-4 text-sm md:text-base"
      >
         Visit Course
      </button>:(
        <div>
        <button
        onClick={() => {
          if (price) {
            addItem({
              id: course.id,
              name: course.fullname,
              price: Number(price.cost),
              quantity: 1,
            });
            toast.success("Item added to cart!");
          }
        }}
        style={{
          borderRadius: "2rem",
          paddingTop: "0.6rem",
          paddingBottom: "0.6rem",
          background: "transparent",
          border: " 2px solid #09256B",
          color: "#09256B",
        }}
        className="w-full primary-btn border rounded-2xl py-2 mb-3 text-sm md:text-base"
      >
        {added ? "Added to cart" : "Add to cart"}
      </button>
      <button
        onClick={() => {
          if (price) {
            addItem({
              id: course.id,
              name: course.fullname,
              price: +price.cost,
              quantity: 1,
            });
            toast.success("Item added to cart!");
          }
          router.push(added ? "/cart" : '/cart/checkout')
        }}
        style={{
          borderRadius: "2rem",
          paddingTop: "0.7rem",
          paddingBottom: "0.7rem",
        }}
        className="w-full primary-btn border rounded-2xl py-2 mb-4 text-sm md:text-base"
      >
        {added ? "Go to cart" : "Buy Now"}
      </button>
      
      {/* Coupon Section */}
      {appliedCoupon ? (
        <div className="flex items-center justify-between bg-green-100 p-3 rounded-full">
          <span className="text-green-800 font-medium">
            Coupon applied: {appliedCoupon.name}
          </span>
          <button 
            onClick={() => {
              setAppliedCoupon(null);
              setCoupon(null);
            }}
            className="text-green-800 hover:text-green-900 font-bold"
          >
            ×
          </button>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
          <input
            type="text"
            style={{ height: "2.7rem" }}
            placeholder="Enter coupon code"
            onChange={(e) => setCouponCode(e.target.value)}
            className="w-full rounded-full border px-3 py-2 text-sm md:text-base"
          />
          <button
            style={{
              borderRadius: "2rem",
              padding: "0.6rem 1rem",
            }}
            onClick={applyCoupon}
            className="primary-btn border sm:ml-2 rounded-2xl text-sm md:text-base whitespace-nowrap"
          >
            Apply
          </button>
        </div>
      )}
      </div>
      )}
    </div>
  );
}