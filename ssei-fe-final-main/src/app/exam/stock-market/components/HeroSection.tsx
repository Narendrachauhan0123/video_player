"use client";
import EnquireForm from "@components/EnquireForm";

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

export default function StockMarketHero({ title, subtitle }: HeroSectionProps) {
  return (
    <section className="relative min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/stock_market-bg.png')"
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              {title}
            </h1>
            
            <p className="text-lg text-blue-100 leading-relaxed">
              {subtitle}
            </p>

            {/* Key Features */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-blue-100">Comprehensive & Structured Learning</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-blue-100">Hands-On Practical Training</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-blue-100">Expert-Led Mentorship</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-blue-100">Flexible, Beginner-Friendly Format</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-blue-100">Personalized Support & Doubt Solving</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-blue-100">Advanced Tools & Risk Management Techniques</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <EnquireForm 
            title="Enquire Now"
            className="shadow-2xl"
            source="stock-market-hero"
          />
        </div>
      </div>
    </section>
  );
}