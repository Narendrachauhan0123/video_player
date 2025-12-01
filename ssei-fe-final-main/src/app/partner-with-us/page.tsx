import Footer from "@components/footer";
import HeaderWithMarquee from "@components/nav-marque";
import { getMarque } from "api/home";
import React from "react";
import {
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  Presentation,
} from "lucide-react";
import { countriesWithStates } from "data/countries-states";
import PartnerLogosCarousel from "./components/PartnerLogosCarousel";

const partnershipHighlights = [
  {
    id: 1,
    title: "Academic Collaborations",
    description: "Co-branded programs for CA, CFA, and FRM preparation.",
    icon: GraduationCap,
  },
  {
    id: 2,
    title: "Corporate Training",
    description: "Specialized finance skill development for professionals.",
    icon: BriefcaseBusiness,
  },
  {
    id: 3,
    title: "Workshops & Seminars",
    description: "Topic-specific training led by expert faculty.",
    icon: Presentation,
  },
  {
    id: 4,
    title: "Franchisee",
    description: "Expand our educational network in your region.",
    icon: Building2,
  },
];

const collaborationTypes = [
  "Academic Collaboration",
  "Corporate Training",
  "Workshops",
  "Seminars",
  "Franchise Opportunity",
];

const partnerBenefits = [
  "Established track record of 10 Lakh+ successful students",
  "Curriculum aligned with global finance examination standards",
  "Flexible delivery modes: in-person, online, hybrid",
  "Dedicated support for program implementation and marketing",
];

// Using comprehensive country codes from data file

const PartnerWithUs = async () => {
  const marque = await getMarque();

  return (
    <div className="bg-white">
      <HeaderWithMarquee marque={marque} />
      <main>
        <HeroSection />
        <PartnershipOpportunities />
        <PartnerLogosCarousel />
        <CFACollaboration />
        <WhyPartner />
        <ClosingSection />
      </main>
      <Footer />
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-[520px] bg-gradient-to-r from-[#051645] via-[#061C55] to-[#0B2A7A]">
      <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-10 py-16 md:py-20 lg:py-24 text-white">
        <div className="max-w-3xl" data-testid="hero-content">
          <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight tracking-tight mb-4 md:mb-6">
          Partner with Sanjay Saraf Educational Institute (SSEI)
            <br className="hidden md:block" />

           <p className="text-xl md:text-2xl leading-relaxed text-white/90 max-w-2xl">Build Finance Excellence Together</p>
          </h1>
          <p className="text-sm md:text-base leading-relaxed text-white/90 max-w-2xl">
            Sanjay Saraf Educational Institute (SSEI)—an official CFA Institute Prep Provider—invites universities, colleges, corporates, and training organizations to collaborate on high-quality finance education.
            <br /><br />
            By partnering with us, you gain access to the expertise of Sanjay Saraf Sir, our proven curriculum, and an extensive student community.
          </p>
        </div>
      </div>
    </section>
  );
};

const PartnershipOpportunities = () => {
  return (
    <section className="py-14 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-center lg:text-left text-[#1F1F1F] mb-10">
              Partnership Opportunities
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {partnershipHighlights.map(({ id, title, description, icon: Icon }) => (
                <div
                  key={id}
                  className="rounded-2xl border border-[#E4E4E4] bg-white shadow-[0px_8px_28px_rgba(15,23,42,0.08)] px-6 py-8 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#0B2A7A]/10 text-[#0B2A7A]">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#1F1F1F] mb-2">{title}</h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">{description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:max-w-sm xl:max-w-md">
            <div className="rounded-3xl border border-[#E6DCC8] bg-[#F6EFE2] px-6 py-7 shadow-[0px_14px_40px_rgba(15,23,42,0.12)]">
              <h3 className="text-2xl font-semibold text-[#1F1F1F] mb-6">Let&apos;s Collaborate</h3>
              <form className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1F1F1F]" htmlFor="partner-name">
                    Name
                  </label>
                  <input
                    id="partner-name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    className="h-12 w-full rounded-xl border border-[#D3C7B5] bg-white px-4 text-sm text-[#1F1F1F] placeholder:text-[#94A3B8] focus:border-[#0B2A7A] focus:outline-none focus:ring-2 focus:ring-[#0B2A7A]/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1F1F1F]" htmlFor="partner-email">
                    Email
                  </label>
                  <input
                    id="partner-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    className="h-12 w-full rounded-xl border border-[#D3C7B5] bg-white px-4 text-sm text-[#1F1F1F] placeholder:text-[#94A3B8] focus:border-[#0B2A7A] focus:outline-none focus:ring-2 focus:ring-[#0B2A7A]/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1F1F1F]" htmlFor="partner-phone">
                    Phone Number
                  </label>
                  <div className="flex gap-2">
                    <select
                      name="countryCode"
                      aria-label="Country code"
                      className="h-12 w-28 rounded-xl border border-[#D3C7B5] bg-white px-3 text-sm text-[#1F1F1F] focus:border-[#0B2A7A] focus:outline-none focus:ring-2 focus:ring-[#0B2A7A]/20"
                      defaultValue={countriesWithStates[0]?.phoneCode}
                    >
                      {countriesWithStates.map((country) => (
                        <option key={country.code} value={country.phoneCode}>
                          {country.name} ({country.phoneCode})
                        </option>
                      ))}
                    </select>
                    <input
                      id="partner-phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      className="h-12 flex-1 rounded-xl border border-[#D3C7B5] bg-white px-4 text-sm text-[#1F1F1F] placeholder:text-[#94A3B8] focus:border-[#0B2A7A] focus:outline-none focus:ring-2 focus:ring-[#0B2A7A]/20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1F1F1F]" htmlFor="collaboration-type">
                    Select Collaboration Type
                  </label>
                  <select
                    id="collaboration-type"
                    name="collaborationType"
                    // defaultValue=""
                    className="h-12 w-full rounded-xl border border-[#D3C7B5] bg-white px-4 text-sm text-[#1F1F1F] placeholder:text-[#94A3B8] focus:border-[#0B2A7A] focus:outline-none focus:ring-2 focus:ring-[#0B2A7A]/20"
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {collaborationTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="mt-3 h-12 w-full rounded-xl bg-[#0B2A7A] text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0a2363]"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CFACollaboration = () => {
  return (
    <section className="py-14 md:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-10">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1F1F1F] mb-4">
            SSEI X CFA Institute Collaboration
          </h2>
          <p className="text-lg md:text-xl text-[#4B5563] max-w-3xl mx-auto">
            CFA Institute x SSEI Webinar | Huge Scholarship Reveal & Finance Career Secrets
          </p>
        </div>

        {/* YouTube Video Embed */}
        <div className="max-w-5xl mx-auto mb-8">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-2xl shadow-2xl"
              src="https://www.youtube.com/embed/G_LHtKFdiW8"
              title="CFA Institute x SSEI Webinar"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Description */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm md:text-base text-[#4B5563] leading-relaxed">
            In collaboration with the CFA Institute, we announced a merit-based CFA Scholarship and guided students on building a real-world finance career through the CFA Program.
          </p>
        </div>
      </div>
    </section>
  );
};

const WhyPartner = () => {
  return (
    <section className="bg-[#0B2A7A] py-14 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8 md:mb-10">
          Why Partner With Us?
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {partnerBenefits.map((benefit) => (
            <div
              key={benefit}
              className="rounded-2xl border border-white/20 bg-white/10 px-5 py-6 text-center text-sm font-medium leading-relaxed text-white"
            >
              {benefit}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ClosingSection = () => {
  return (
    <section className="bg-[#F6EFE2] py-14 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-10 text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#1F1F1F] max-w-4xl mx-auto leading-snug mb-4">
          Partnership is about multiplying impact;
        </h2>
        <p className="text-lg md:text-xl text-[#4B5563] max-w-3xl mx-auto mb-10">
          together, we can train the next generation of finance leaders.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href="#"
            className="inline-flex h-12 items-center justify-center rounded-full border border-[#0B2A7A] px-8 text-sm font-semibold text-[#0B2A7A] transition-colors duration-200 hover:bg-[#0B2A7A] hover:text-white"
          >
            Start a Partnership
          </a>
          <a
            href="#"
            className="inline-flex h-12 items-center justify-center rounded-full border border-[#0B2A7A] px-8 text-sm font-semibold text-[#0B2A7A] transition-colors duration-200 hover:bg-[#0B2A7A] hover:text-white"
          >
            Download Brochure
          </a>
        </div>
      </div>
    </section>
  );
};

export default PartnerWithUs;
