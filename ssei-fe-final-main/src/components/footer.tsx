"use client";

import Link from "next/link";
import Image from "next/image";
import { Footer as FooterType } from "interfaces/home";

interface FooterProps {
  data?: FooterType;
}

export default function Footer({ data }: FooterProps) {
  return (
    <div className="bg-[#EEEEEE]">

    <footer className="px-6 pt-12 pb-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 mb-12">
        {/* Logo Section */}
        <div className="w-full md:w-auto flex justify-center md:justify-start">
              <Image
                height={90}
                width={90}
                src="/svg/logo.svg"
                alt="Sanjay Saraf"
            className="object-contain"
          />
        </div>

        {/* Links Container */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
        {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="font-semibold text-base md:text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-para-color">
            {data?.quickLinks && data.quickLinks.length > 0 ? (
              data.quickLinks
                .filter((link) => {
                  // Filter out Blogs links
                  const href = link.href?.toLowerCase() || '';
                  const label = link.label?.toLowerCase() || '';
                  return !href.includes('/blogs') && !label.includes('blog');
                })
                .map((link) => (
                <li key={link.id} className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))
            ) : (
              <>
                <li className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href="/">
                    Home Page
                  </Link>
                </li>
                <li className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href="/about-us">
                    About Us
                  </Link>
                </li>
                <li className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href="/courses">
                    Course Offerings
                  </Link>
                </li>
                <li className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href="/mock-tests">
                    Mocks
                  </Link>
                </li>
                {/* <li className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href="/blogs">
                    Blogs
                  </Link>
                </li> */}
                <li className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href="/partner-with-us">
                    Partner with Us
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* Legal Links */}
          <div className="text-center md:text-left">
            <h4 className="font-semibold text-base md:text-lg mb-4">Legal Links</h4>
          <ul className="space-y-2 text-sm text-para-color">
            {data?.legalLinks && data.legalLinks.length > 0 ? (
              data.legalLinks
                .filter((link) => {
                  // Filter out Blogs links
                  const href = link.href?.toLowerCase() || '';
                  const label = link.label?.toLowerCase() || '';
                  return !href.includes('/blogs') && !label.includes('blog');
                })
                .map((link) => (
                <li key={link.id} className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))
            ) : (
              <>
                <li className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href="/privacy-policy">
                    Privacy Policy
                  </Link>
                </li>
                <li className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href="/terms-of-use">
                    Terms of Use
                  </Link>
                </li>
                <li className="pt-1 pb-1">
                    <Link className="font-16 hover:text-[#09256B] transition-colors" href="/refund-policy">
                    Refund Policy
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>

          {/* Connect With Us */}
          <div className="col-span-2 md:col-span-1 text-center md:text-left">
            <h4 className="font-semibold text-base md:text-lg mb-4">Connect With Us</h4>
            <ul className="space-y-2 flex md:block gap-3 md:gap-0 flex-wrap justify-center md:justify-start text-sm text-para-color">
            {data?.socialLinks && data.socialLinks.length > 0 ? (
              data.socialLinks.map((socialLink) => (
                <li key={socialLink.id} className="pt-1 pb-1">
                  <Link 
                    href={socialLink.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center hover:text-[#09256B] transition-colors group"
                  >
                  <div className="self-center">
                    {socialLink.icon ? (
                      <Image
                        src={socialLink.icon.url}
                        alt={socialLink.label}
                        width={21}
                        height={21}
                          className="w-5 h-5 transition-transform group-hover:scale-110"
                      />
                    ) : (
                      <span className="w-5 h-5 bg-gray-400 rounded"></span>
                    )}
                  </div>
                    <span className="font-16 self-center ml-3">
                      {socialLink.label}
                    </span>
                    </Link>
                </li>
              ))
            ) : (
              <>
                <li className="pt-1 pb-1">
                  <Link 
                    href="https://www.facebook.com/SanjaySarafEducationalInstitute/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center hover:text-[#09256B] transition-colors group"
                  >
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 21 21"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="transition-transform group-hover:scale-110"
                    >
                      <path
                        d="M20.6665 10.3033C20.6665 4.7467 16.1894 0.242188 10.6665 0.242188C5.14365 0.242188 0.666504 4.7467 0.666504 10.3033C0.666504 15.325 4.32334 19.4874 9.104 20.2422V13.2116H6.56494V10.3033H9.104V8.08671C9.104 5.56515 10.597 4.17231 12.8811 4.17231C13.9753 4.17231 15.1196 4.36882 15.1196 4.36882V6.8448H13.8587C12.6165 6.8448 12.229 7.62041 12.229 8.41609V10.3033H15.0024L14.5591 13.2116H12.229V20.2422C17.0097 19.4874 20.6665 15.3252 20.6665 10.3033Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="font-16 ml-3">Facebook</span>
                    </Link>
                </li>
                <li className="pt-1 pb-1">
                  <Link 
                    href="https://www.instagram.com/sseieducation/?hl=en" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center hover:text-[#09256B] transition-colors group"
                  >
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 19 19"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="transition-transform group-hover:scale-110"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M13.6665 0.242188H5.6665C2.90508 0.242188 0.666504 2.48077 0.666504 5.24219V13.2422C0.666504 16.0036 2.90508 18.2422 5.6665 18.2422H13.6665C16.4279 18.2422 18.6665 16.0036 18.6665 13.2422V5.24219C18.6665 2.48077 16.4279 0.242188 13.6665 0.242188ZM16.9165 13.2422C16.911 15.0348 15.4591 16.4867 13.6665 16.4922H5.6665C3.87385 16.4867 2.42199 15.0348 2.4165 13.2422V5.24219C2.42199 3.44954 3.87385 1.99768 5.6665 1.99219H13.6665C15.4591 1.99768 16.911 3.44954 16.9165 5.24219V13.2422ZM14.4165 5.49219C14.9688 5.49219 15.4165 5.04447 15.4165 4.49219C15.4165 3.93991 14.9688 3.49219 14.4165 3.49219C13.8642 3.49219 13.4165 3.93991 13.4165 4.49219C13.4165 5.04447 13.8642 5.49219 14.4165 5.49219ZM9.6665 4.74219C7.18122 4.74219 5.1665 6.75691 5.1665 9.24219C5.1665 11.7275 7.18122 13.7422 9.6665 13.7422C12.1518 13.7422 14.1665 11.7275 14.1665 9.24219C14.1692 8.04789 13.6959 6.90176 12.8514 6.05727C12.0069 5.21278 10.8608 4.73953 9.6665 4.74219ZM6.9165 9.24219C6.9165 10.761 8.1477 11.9922 9.6665 11.9922C11.1853 11.9922 12.4165 10.761 12.4165 9.24219C12.4165 7.72339 11.1853 6.49219 9.6665 6.49219C8.1477 6.49219 6.9165 7.72339 6.9165 9.24219Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="font-16 ml-3">Instagram</span>
                    </Link>
                </li>
                <li className="pt-1 pb-1">
                  <Link 
                    href="https://x.com/ssei_education" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center hover:text-[#09256B] transition-colors group"
                  >
                    <svg
                      width="19"
                      height="17"
                      viewBox="0 0 19 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="transition-transform group-hover:scale-110"
                    >
                      <path
                        d="M14.8426 0.242188H17.6027L11.5726 7.01959L18.6665 16.2422H13.1121L8.7616 10.6488L3.78373 16.2422H1.02194L7.47167 8.99299L0.666504 0.242188H6.36195L10.2944 5.35481L14.8426 0.242188ZM13.8738 14.6176H15.4033L5.53091 1.78147H3.8897L13.8738 14.6176Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="font-16 ml-3">X</span>
                    </Link>
                </li>
                <li className="pt-1 pb-1">
                  <Link 
                    href="https://in.linkedin.com/company/sanjay-saraf-educational-institute" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center hover:text-[#09256B] transition-colors group"
                  >
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 19 19"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="transition-transform group-hover:scale-110"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M2.1665 0.242188C1.33807 0.242188 0.666504 0.913758 0.666504 1.74219V16.7422C0.666504 17.5706 1.33807 18.2422 2.1665 18.2422H17.1665C17.9949 18.2422 18.6665 17.5706 18.6665 16.7422V1.74219C18.6665 0.913758 17.9949 0.242188 17.1665 0.242188H2.1665ZM6.18726 4.24491C6.19289 5.20116 5.47711 5.79038 4.62773 5.78616C3.82757 5.78194 3.13007 5.14491 3.13429 4.24632C3.13851 3.40116 3.80648 2.72194 4.67414 2.74163C5.55445 2.76132 6.19289 3.40679 6.18726 4.24491ZM9.9462 7.00395H7.42621H7.4248V15.5638H10.0882V15.3641C10.0882 14.9842 10.0879 14.6042 10.0876 14.2241C10.0868 13.2103 10.0859 12.1954 10.0911 11.1819C10.0925 10.9358 10.1037 10.6799 10.167 10.445C10.4046 9.56749 11.1936 9.00079 12.0739 9.14009C12.6392 9.22859 13.0132 9.55629 13.1707 10.0893C13.2678 10.4225 13.3114 10.7811 13.3156 11.1285C13.327 12.1761 13.3254 13.2237 13.3238 14.2714C13.3232 14.6412 13.3226 15.0112 13.3226 15.381V15.5624H15.9945V15.3571C15.9945 14.9051 15.9943 14.4532 15.994 14.0013C15.9935 12.8718 15.9929 11.7423 15.9959 10.6124C15.9973 10.1019 15.9425 9.59849 15.8173 9.10489C15.6303 8.37079 15.2436 7.76329 14.615 7.32459C14.1692 7.01238 13.6798 6.81129 13.1328 6.78879C13.0705 6.7862 13.0077 6.78281 12.9446 6.7794C12.6649 6.76428 12.3806 6.74892 12.1132 6.80285C11.3482 6.95613 10.6761 7.30629 10.1684 7.92359C10.1094 7.99439 10.0517 8.06629 9.9656 8.17359L9.9462 8.19789V7.00395ZM3.34814 15.5666H5.99892V7.00952H3.34814V15.5666Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="font-16 ml-3">LinkedIn</span>
                    </Link>
                </li>
                <li className="pt-1 pb-1">
                  <Link 
                    href="https://www.youtube.com/channel/UCyGRqIWaKw79FC3VMKSCRqw"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center hover:text-[#09256B] transition-colors group"
                  >
                    <svg
                      width="21"
                      height="15"
                      viewBox="0 0 21 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="transition-transform group-hover:scale-110"
                    >
                      <path
                        d="M20.2593 2.20301C20.1454 1.78041 19.9228 1.39501 19.6137 1.08518C19.3046 0.775338 18.9197 0.551868 18.4973 0.437007C16.9313 0.00700739 10.6663 7.59651e-06 10.6663 7.59651e-06C10.6663 7.59651e-06 4.40235 -0.00699261 2.83535 0.404007C2.41327 0.524154 2.02917 0.750785 1.71991 1.06214C1.41066 1.3735 1.18663 1.75913 1.06935 2.18201C0.656345 3.74801 0.652345 6.99601 0.652345 6.99601C0.652345 6.99601 0.648345 10.26 1.05835 11.81C1.28835 12.667 1.96335 13.344 2.82135 13.575C4.40335 14.005 10.6513 14.012 10.6513 14.012C10.6513 14.012 16.9163 14.019 18.4823 13.609C18.9048 13.4943 19.2901 13.2714 19.6 12.9622C19.9099 12.653 20.1337 12.2682 20.2493 11.846C20.6633 10.281 20.6663 7.03401 20.6663 7.03401C20.6663 7.03401 20.6863 3.76901 20.2593 2.20301ZM8.66235 10.005L8.66735 4.00501L13.8743 7.01001L8.66235 10.005Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="font-16 ml-3">YouTube</span>
                    </Link>
                </li>
              </>
            )}
          </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-300 pt-6 gap-3 md:gap-0">
        <p className="para text-center md:text-left text-sm">
          {data?.copyright || "© 2025 Sanjay Saraf Educational Institute. All rights reserved."}
        </p>
        <div className="flex flex-wrap justify-center md:justify-end gap-3 md:gap-6">
          {data?.bottomLinks && data.bottomLinks.length > 0 ? (
            data.bottomLinks
              .filter((link) => {
                // Filter out Blogs links
                const href = link.href?.toLowerCase() || '';
                const label = link.label?.toLowerCase() || '';
                return !href.includes('/blogs') && !label.includes('blog');
              })
              .map((link) => (
              <Link 
                key={link.id} 
                className="para text-sm hover:text-[#09256B] transition-colors" 
                href={link.href}
              >
                {link.label}
              </Link>
            ))
          ) : (
            <>
              <Link className="para text-sm hover:text-[#09256B] transition-colors" href="/privacy-policy">
                Privacy Policy
              </Link>
              <Link className="para text-sm hover:text-[#09256B] transition-colors" href="/terms-of-service">
                Terms of Service
              </Link>
              <Link className="para text-sm hover:text-[#09256B] transition-colors" href="/cookie-settings">
                Cookie Settings
              </Link>
            </>
          )}
        </div>
      </div>
    </footer>
          
    </div>
  );
}
