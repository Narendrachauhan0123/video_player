"use client";

import Image from "next/image";

const partnerLogos = [
  { id: 1, src: "/logos/logo-1.png", label: "Partner 1" },
  { id: 2, src: "/logos/logo-2.png", label: "Partner 2" },
  { id: 3, src: "/logos/logo-3.png", label: "Partner 3" },
  { id: 4, src: "/logos/logo-4.png", label: "Partner 4" },
  { id: 5, src: "/logos/logo-5.png", label: "Partner 5" },
  { id: 6, src: "/logos/logo-6.png", label: "Partner 6" },
  { id: 7, src: "/logos/logo-7.png", label: "Partner 7" },
];

export default function PartnerLogosCarousel() {
  // Duplicate the logos array for seamless infinite scroll
  const duplicatedLogos = [...partnerLogos, ...partnerLogos];

  return (
    <section className="py-12 md:py-16 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1F1F1F] mb-8 md:mb-12">
          Our Existing Partnerships
        </h2>
        
        {/* Infinite Scroll Container */}
        <div className="relative w-full overflow-hidden">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          
          {/* Scrolling logos */}
          <div 
            className="flex"
            style={{
              animation: 'scroll-infinite 30s linear infinite',
            }}
            onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'}
            onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}
          >
            {duplicatedLogos.map(({ id, src, label }, index) => (
              <div
                key={`${id}-${index}`}
                className="flex-shrink-0 mx-8 md:mx-12"
              >
                <div className="flex h-32 w-52 md:h-40 md:w-64 items-center justify-center bg-white px-8 py-6 transition-transform duration-300 hover:scale-110">
                  <div className="relative w-full h-full">
                    <Image
                      src={src}
                      alt={label}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 208px, 256px"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes scroll-infinite {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `
      }} />
    </section>
  );
}

