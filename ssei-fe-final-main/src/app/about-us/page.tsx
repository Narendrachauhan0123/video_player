import React from "react";
import Footer from "@components/footer";
import HeaderWithMarquee from "@components/nav-marque";
import AboutUsSection from "./components/header";
import FacultySection from "./components/faculty";
// import QuerySection from "./components/query";
import AnyQuestion from "./components/AnyQuestion";
import WhyChooseSSEI from "./components/WhyChooseSSEI";
import { getAboutPage } from "api/about";
import OurRanks from "app/components/our-ranks";
// import { StoryData } from "./interface";
import { getTeachers } from "api/teacher";
import { getHome, getMarque } from "api/home";
import AdvantageSection from "app/components/AdvantageSection";
import Image from "next/image";
import FaqSection from "app/components/Faq";

// Revalidate this page every 60 seconds (ISR)
export const revalidate = 60;

export default async function AboutUs() {
  const [about, teachers, homeContent, marque] = await Promise.all([
    getAboutPage(),
    getTeachers(),
    getHome(),
    getMarque()
  ]);
  console.log(about, "About Us Page Data",teachers, "Teachers Data",homeContent, "Home Content Data");
  
  const defaultWhyChooseFeatures = [
    {
      id: 1,
      title: "Proven Track Record",
      description: "Consistently high pass rates across CA, CFA, and FRM courses."
    },
    {
      id: 2,
      title: "Expert Faculty",
      description: "Led by Sanjay Saraf Sir, backed by a team of domain specialists."
    },
    {
      id: 3,
      title: "Global Alumni Network",
      description: "1000+ alumni are placed in top companies across the globe."
    },
    {
      id: 4,
      title: "Comprehensive Materials",
      description: "Well-structured notes, question banks, and mock tests."
    },
    {
      id: 5,
      title: "Flexible Learning Options",
      description: "Live online, recorded, and classroom options to fit every schedule."
    }
  ];

  const safeAbout: any = {
    ...about,
    why_choose_features: about?.why_choose_features?.length && about?.why_choose_features?.length > 0 ? about.why_choose_features : defaultWhyChooseFeatures
  };

  // Default FAQ data if not available from API
  const defaultFaqs = [
    {
      id: 1,
      question: "What makes SSEI different from other institutes?",
      answer: "As an official CFA Institute prep provider, we don't \"teach the slides.\" Our classes are deep-dive, example-rich sessions that make concepts stick and become usable in real life, not just in exams. Every topic is taught with real company cases, spreadsheet work, and heavy practice, so knowledge becomes \"application-ready,\" not memorized trivia. With 25+ years of mentoring means we know how to get students from diverse backgrounds to genuine mastery. Data-driven practice: Percentile + accuracy after every mock to benchmark you against real peers. Hands-on exam craft: We obsess over calculator mastery (to the 6th decimal!) and exam-speed execution."
    },
    {
      id: 2,
      question: "I'm a working professional/college student. Can I realistically manage the classes?",
      answer: "Yes. Many working professionals and students plan a 9–12 month runway instead of compressing everything into six months. Our formats, summaries, and modular practice let you adjust weekly intensity without compromising full coverage. The method encourages sustained effort, so even with a job or college load, your prep compounds."
    },
    {
      id: 3,
      question: "I don't have a commerce or math background. Will I be able to cope?",
      answer: "Absolutely. We routinely teach mixed cohorts - some are strong in numbers, others in judgment, some new to Accounts/QM/Eco. We start with foundations and then move quickly into real-life applications. The design is inclusive and customized to your starting point, so you're never left behind."
    },
    {
      id: 4,
      question: "How does SSEI compare on fees? Why not the cheapest option?",
      answer: "Cheaper programs often cut hours and application work, which looks efficient but costs more in re-attempts and lost career upside. Our pricing reflects depth, personalization, and real-world readiness. You're not paying to \"finish the syllabus\"; you're investing in mastery that compounds - for the exam, interviews, and your first year on the job."
    },
    {
      id: 5,
      question: "What outcomes should I expect after CFA/FRM/CA with SSEI?",
      answer: "Our philosophy is to help you command higher roles and packages by being job-ready from day one. We target the upper band of fresher opportunities by training you to apply knowledge immediately (not just recite it). Result: stronger interviews, faster ramp-up on the job, and long-term career momentum."
    }
  ];

  const faqs = safeAbout?.faqs || defaultFaqs;

  return (
    <main className="bg-white text-black">
      <HeaderWithMarquee marque={marque} />
      <AboutUsSection about={safeAbout} />
      <Image src="/images/about.png" alt="About Us" className="w-full " height={200} width={500} />
      <WhyChooseSSEI features={safeAbout?.why_choose_features} />
      <FacultySection teachers={teachers} />
      <AdvantageSection
        advantages={safeAbout?.advantage || []}
        toolkit={safeAbout?.success_toolkit || []}
      />
      {homeContent?.rank_holders?.students?.length && <OurRanks
        title={homeContent?.rank_holders?.title || "Our Rank Holders"}
        subtitle={homeContent?.rank_holders?.subtitle || "Celebrating Excellence"}
        description={homeContent?.rank_holders?.description || ""}
        students={homeContent?.rank_holders?.students || []}
      />}
   
      <AnyQuestion />
      <FaqSection
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our courses and services"
        faqs={faqs}
      />
      <Footer data={homeContent?.footer} />
    </main>
  );
}