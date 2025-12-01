"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import CustomDropdown from "./CustomDropdown";
import ProfileDropdown from "app/my-courses/[id]/component/profileDropdown";
import { useAuthStore } from "utils/auth";
import CartDropdown from "./CartDropdown";
import Modal from "./ModelWrap";
import LoginForm from "app/login/component/LoginForm";
import { INotice } from "api/home";

// Marquee Item Component
function MarqueeItem({ notice, index }: { notice: INotice; index: number }) {
  const content = (
    <span className="inline-flex items-center">
      {/* separator pipe except first */}
      {index !== 0 && (
        <span className="mx-4 text-white/60">|</span>
      )}
      <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span>
      <span className="mx-2">{notice.title}</span>
    </span>
  );

  if (notice.redirect) {
    // Check if it's an external URL
    const isExternal = notice.redirect.startsWith('http://') || notice.redirect.startsWith('https://');
    
    if (isExternal) {
      return (
        <a
          href={notice.redirect}
          className="marquee-item clickable"
        >
          {content}
        </a>
      );
    } else {
      return (
        <Link href={notice.redirect} className="marquee-item clickable">
          {content}
        </Link>
      );
    }
  }

  return (
    <span className="marquee-item">
      {content}
    </span>
  );
}

export default function HeaderWithMarquee({ marque }: { marque?: INotice[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [, setDropdownOpen] = useState(false);
  const { token } = useAuthStore();
  const [showLogin, setShowLogin] = useState(false);

  return (
    <header className="w-full bg-white">
      {/* Desktop Navigation Row */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6 md:py-6">
          {/* Desktop Layout */}
          <div className="hidden lg:flex items-center">
            {/* Left: Logo and Nav items */}
            <div className="flex items-center gap-8">
              <Link href="/" className="cursor-pointer">
                <Image
                  height={80}
                  width={80}
                  src="/svg/logo.svg"
                  alt="Sanjay Saraf"
                  className="h-16 w-auto"
                />
              </Link>

              {/* Nav items close to logo */}
              <nav className="flex items-center gap-8 text-gray-800 font-semibold ml-14">
                <Link href="/" className="hover:text-blue-900 transition-colors">
                  <p className="text-lg">Home</p>
                </Link>
                <CustomDropdown
                  label="Courses"
                  items={[
                    {
                      label: "CFA",
                      subItems: [
                        { label: "CFA Level I", href: "/exam/cfa/level-1" },
                        { label: "CFA Level II", href: "/exam/cfa/level-2" },
                        { label: "CFA Level III", href: "/exam/cfa/level-3" },
                      ],
                    },
                    {
                      label: "CA",
                      subItems: [
                        { label: "CA Foundation", href: "/exam/ca/foundation" },
                        { label: "CA Intermediate", href: "/exam/ca/intermediate" },
                        { label: "CA Final", href: "/exam/ca/final" },
                      ],
                    },
                    {
                      label: "FRM",
                      subItems: [
                        { label: "FRM Part I", href: "/exam/frm/part-1" },
                        { label: "FRM Part II", href: "/exam/frm/part-2" },
                      ],
                    },
                    { label: "Stock Market", href: "/exam/stock-market" },
                  ]}
                />
                <Link href="/mock-tests" className="hover:text-blue-900 transition-colors">
                 <p className="text-lg">Mock Tests</p>
                </Link>
                {/* <Link href="/blogs" className="hover:text-blue-900 transition-colors">
                  <p className="text-lg">Blogs</p>
                </Link> */}
               
                <Link href="/contact-us" className="hover:text-blue-900 transition-colors">
                  <p className="text-lg">Contact Us</p>
                </Link>
                <CustomDropdown
                  label="More"
                  items={[
                    { label: "About Us", href: "/about-us" },
                    // { label: "Blogs", href: "/blogs" },
                    { label: "Partner With Us", href: "/partner-with-us" },
                  ]}
                />
              </nav>
            </div>

            {/* Right: Contact Info and Actions */}
            <div className="flex items-center gap-5 ml-auto">
              {/* Phone */}
              <a
                href="tel:+917595053300"
                className="flex items-center gap-2 font-semibold text-sm text-gray-600 hover:text-blue-900 transition-colors"
                title="+91-7595053300"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="leading-none hidden xl:inline">+91-7595053300</span>
                <span className="leading-none xl:hidden">Phone</span>
              </a>

              {/* WhatsApp */}
              <a 
                href="https://wa.me/917595053300"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-semibold text-sm text-gray-600 hover:text-green-600 transition-colors"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span className="leading-none">WhatsApp</span>
              </a>

              {/* Cart */}
              <CartDropdown />

              {/* Sign in/Profile */}
              {token ? (
                <ProfileDropdown dashboard={false} />
              ) : (
                <button
                  onClick={() => setShowLogin(true)}
                  className="bg-[#09256B] hover:bg-blue-800 text-white font-semibold px-8 py-2.5 rounded-full shadow-sm transition-colors"
                >
                  <span className="text-lg leading-none">Sign in</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Layout (small screens) */}
          <div className="md:hidden pt-2 pb-2">
            {/* Top row: Hamburger, Logo, Contact & User Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {/* Left: Hamburger Menu */}
                <button
                  className="text-gray-600 hover:text-blue-900 p-2"
                  onClick={() => {
                    setIsOpen(!isOpen);
                    setDropdownOpen(false);
                  }}
                  aria-label="Toggle menu"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={
                        isOpen
                          ? "M6 18L18 6M6 6l12 12"
                          : "M4 6h16M4 12h16M4 18h16"
                      }
                    />
                  </svg>
                </button>

                {/* Logo */}
                <Link href="/" className="cursor-pointer">
                  <Image
                    height={50}
                    width={50}
                    src="/svg/logo.svg"
                    alt="Sanjay Saraf"
                    className="h-10 w-auto"
                  />
                </Link>
              </div>

              {/* Right: Contact Info & User Actions */}
              <div className="flex items-center gap-3">
                {/* Phone */}
                <a 
                  href="tel:+917595053300"
                  className="p-2 text-gray-600 hover:text-blue-900 transition-colors flex items-center justify-center"
                  title="+91-7595053300"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </a>

                {/* WhatsApp */}
                <a 
                  href="https://wa.me/917595053300"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-600 hover:text-green-600 transition-colors flex items-center justify-center"
                  title="WhatsApp"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </a>

                {/* Cart */}
                <div className="[&>div]:ml-0">
                  <CartDropdown />
                </div>

                {/* Sign in/Profile */}
                {token ? (
                  <ProfileDropdown dashboard={false} />
                ) : (
                  <button
                    onClick={() => setShowLogin(true)}
                    className="bg-blue-900 hover:bg-blue-800 text-white font-semibold px-4 py-2 rounded-full text-xs shadow-sm transition-colors whitespace-nowrap flex items-center justify-center"
                  >
                    Sign in
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Tablet Layout (medium screens) */}
          <div className="hidden md:flex lg:hidden items-center justify-between py-2">
            {/* Left: Hamburger Menu + Logo */}
            <div className="flex items-center gap-4">
              <button
                className="text-gray-600 hover:text-blue-900 p-2"
                onClick={() => {
                  setIsOpen(!isOpen);
                  setDropdownOpen(false);
                }}
                aria-label="Toggle menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={
                      isOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
              <Link href="/" className="cursor-pointer">
                <Image
                  height={50}
                  width={50}
                  src="/svg/logo.svg"
                  alt="Sanjay Saraf"
                  className="h-10 w-auto"
                />
              </Link>
            </div>

            {/* Right Side: Contact Info and User Actions */}
            <div className="flex items-center gap-5">
              {/* Phone */}
              <a
                href="tel:+917595053300"
                className="flex items-center gap-2 font-semibold text-sm text-gray-600 hover:text-blue-900 transition-colors"
                title="+91-7595053300"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="leading-none">+91-7595053300</span>
              </a>

              {/* WhatsApp */}
              <a 
                href="https://wa.me/917595053300"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-semibold text-sm text-gray-600 hover:text-green-600 transition-colors"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span className="leading-none">WhatsApp</span>
              </a>

              {/* Cart */}
              <CartDropdown />

              {/* Sign in/Profile */}
              {token ? (
                <ProfileDropdown dashboard={false} />
              ) : (
                <button
                  onClick={() => setShowLogin(true)}
                  className="bg-blue-900 hover:bg-blue-800 text-white font-semibold px-6 py-2.5 rounded-full text-sm shadow-sm transition-colors flex items-center justify-center whitespace-nowrap"
                >
                  Sign in
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Navigation */}
      <nav
        className={`lg:hidden flex-col absolute top-[95px] left-0 w-full bg-white shadow-lg z-50 transition-all duration-300 ${isOpen ? "flex" : "hidden"
          }`}
      >
        <Link
          href="/"
          className="block py-4 px-6 border-b border-gray-100 hover:bg-gray-50 font-semibold text-gray-800 text-base"
        >
          Home
        </Link>
        <div className="border-b px-6 font-bold border-gray-100">
          <CustomDropdown
            label="Courses"
            items={[
              {
                label: "CFA",
                subItems: [
                  { label: "CFA Level I", href: "/exam/cfa/level-1" },
                  { label: "CFA Level II", href: "/exam/cfa/level-2" },
                  { label: "CFA Level III", href: "/exam/cfa/level-3" },
                ],
              },
              {
                label: "CA",
                subItems: [
                  { label: "CA Foundation", href: "/exam/ca/foundation" },
                  { label: "CA Intermediate", href: "/exam/ca/intermediate" },
                  { label: "CA Final", href: "/exam/ca/final" },
                ],
              },
              {
                label: "FRM",
                subItems: [
                  { label: "FRM Part I", href: "/exam/frm/part-1" },
                  { label: "FRM Part II", href: "/exam/frm/part-2" },
                ],
              },
              { label: "Stock Market", href: "/exam/stock-market" },
            ]}
          />
        </div>
        <Link
          href="/mock-tests"
          className="block py-4 px-6 border-b border-gray-100 hover:bg-gray-50 font-semibold text-gray-800 text-base"
        >
          Mock Tests
        </Link>
        {/* <Link
          href="/blogs"
          className="block py-4 px-6 border-b border-gray-100 hover:bg-gray-50 font-semibold text-gray-800 text-base"
        >
          Blogs
        </Link> */}
        <Link
          href="/contact-us"
          className="block py-4 px-6 border-b border-gray-100 hover:bg-gray-50 font-semibold text-gray-800 text-base"
        >
          Contact Us
        </Link>
        <div className="border-b border-gray-100 font-bold px-6">
          <CustomDropdown
            label="More"
            items={[
              { label: "About Us", href: "/about-us" },
              // { label: "Blogs", href: "/blogs" },
              { label: "Partner With Us", href: "/partner-with-us" },
            ]}
          />
        </div>
        {!token && (
          <div className="p-6">
            <button
              onClick={() => setShowLogin(true)}
              className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-full text-center transition-colors"
            >
              Sign In
            </button>
          </div>
        )}
      </nav>

      {/* Marquee Section with separators */}
      {marque && marque.length > 0 && (
        <div className="bg-blue-900 overflow-hidden whitespace-nowrap relative">
          <div className="marquee-container flex">
            {/* First set of marquee items */}
            <div className="marquee-content flex items-center text-white text-sm py-2 px-4">
              {marque.map((m, i) => (
                <MarqueeItem key={`first-${i}`} notice={m} index={i} />
              ))}
              {/* Separator between sets */}
              <span className="mx-4 text-white/60">|</span>
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="marquee-content flex items-center text-white text-sm py-2 px-4" aria-hidden="true">
              {marque.map((m, i) => (
                <MarqueeItem key={`second-${i}`} notice={m} index={i} />
              ))}
              {/* Separator between sets */}
              <span className="mx-4 text-white/60">|</span>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      <Modal isOpen={showLogin} onClose={() => setShowLogin(false)}>
        <LoginForm onClose={() => setShowLogin(false)} />
      </Modal>

      <style jsx>{`
        .marquee-container {
          animation: marquee-scroll 40s linear infinite;
        }
        .marquee-content {
          flex-shrink: 0;
        }
        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .marquee-item {
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .marquee-item:hover {
          opacity: 0.8;
        }
        .marquee-item:not(.clickable) {
          cursor: default;
        }
      `}</style>
    </header>
  );
}