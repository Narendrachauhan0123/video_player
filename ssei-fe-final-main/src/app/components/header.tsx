"use client";
import { API_ENDPOINTS } from "api/endpoints";
import { HomeContent } from "interfaces/home";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection({ data }: { data: HomeContent }) {
  if (!data) return <></>;
  const heroTitle = data?.title;
  const heroDescription = data?.description;
  const getImageSource = () => {
    try {
      if (data?.feature_image?.url) {
        return API_ENDPOINTS.adminImageBaseUrl + data.feature_image.url;
      }
      return "/images/home-page.png";
    } catch (error) {
      console.warn("Error accessing feature image:", error);
      return "/images/home-page.png";
    }
  };

  const profileImageUrl = getImageSource();
  const profileImageAlt = data?.icon?.name || "Professional educator";

  return (
    <section className="bg-white relative overflow-hidden w-full">
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          backgroundImage: 'url(/images/hero-banner.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-white/80 bg-opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 max-w-7xl">
        {/* ✅ Reordered for mobile: image first then text */}
        <div className="w-full flex lg:flex-row flex-col items-end gap-4 lg:gap-8 min-h-[600px] lg:min-h-[700px] xl:min-h-[750px]">
          {/* Image block first on mobile */}
          <div className="w-full lg:w-[45%] flex justify-center lg:justify-end relative order-1 lg:order-2">
            <div
              className="absolute inset-0 lg:hidden"
              style={{
                backgroundImage: 'url(/images/hero-banner.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <div className="absolute inset-0 bg-white/80 bg-opacity-20"></div>
            </div>
            <div className="relative w-full h-[300px] sm:h-[400px] md:h-[550px] lg:h-[600px] xl:h-[650px] z-10">
              <div className="relative h-full w-full max-w-[250px] sm:max-w-none mx-auto sm:mx-0 max-md:top-10 lg:top-8 xl:top-10">
                <Image
                  src={profileImageUrl}
                  alt={profileImageAlt}
                  width={600}
                  height={800}
                  className="h-full w-full object-contain sm:object-cover object-center"
                  priority
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/images/home-page.png";
                  }}
                />
              </div>
            </div>
          </div>

          {/* Text block second on mobile */}
          <div className="lg:w-[55%] w-full space-y-4 lg:space-y-6 text-center lg:text-left flex flex-col justify-start pt-12 lg:pt-32 xl:pt-40 lg:pl-6 pb-8 lg:py-16 xl:py-20 order-2 lg:order-1">
            <h1 className="text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#09256B] leading-tight max-md:text-3xl">
              {heroTitle}
            </h1>

            <p className="text-base font-semibold md:text-lg lg:text-lg xl:text-xl text-gray-600 leading-relaxed mx-auto lg:mx-0 max-w-3xl">
              {heroDescription}
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 lg:gap-4 pt-6 lg:pt-8 w-full">
              <Link
                href="/courses"
                className="relative text-[#09256B] border-2 border-[#09256B] sm:w-auto w-full font-semibold px-6 py-3 lg:px-7 lg:py-3.5 rounded-full transition-all duration-300 text-center inline-block overflow-hidden group hover:text-white"
              >
                <span className="absolute inset-0 bg-[#09256B] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out rounded-full"></span>
                <p className="text-base lg:text-lg xl:text-xl relative z-10">Explore Our Courses</p>
              </Link>
              <Link
                href="/contact-us"
                className="relative text-[#09256B] border-2 border-[#09256B] sm:w-auto w-full font-semibold px-6 py-3 lg:px-7 lg:py-3.5 rounded-full transition-all duration-300 text-center inline-block overflow-hidden group hover:text-white"
              >
                <span className="absolute inset-0 bg-[#09256B] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out rounded-full"></span>
                <p className="text-base lg:text-lg xl:text-xl relative z-10">Schedule Consultation</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
