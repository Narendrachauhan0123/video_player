import HeaderWithMarquee from "@components/nav-marque";
import Footer from "@components/footer";
import ReadyTake from "@components/ReadyTake";
import { getStockMarket } from "api/exam";
import { getHome, getMarque } from "api/home";
import StockMarketHero from "./components/HeroSection";
import StockMarketCourses from "./components/CoursesSection";
import WhyChoose from "../components/why-choose";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stock Market Courses - Learn Trading & Investment | SSEI",
  description: "Master stock market trading with SSEI's NSE-certified courses. Learn technical analysis, F&O trading, and investment strategies from expert traders. Beginner to advanced programs available.",
  keywords: "stock market courses, trading courses, technical analysis, F&O trading, investment courses, NSE certification, SSEI",
  openGraph: {
    title: "Stock Market Courses - Learn Trading & Investment | SSEI",
    description: "Master stock market trading with SSEI's NSE-certified courses. Learn technical analysis, F&O trading, and investment strategies from expert traders.",
    type: "website",
  },
};

export default async function StockMarketPage() {
  const [stockMarketData, homeContent, marque] = await Promise.all([
    getStockMarket(),
    getHome(),
    getMarque()
  ]);

  return (
    <main>
      <HeaderWithMarquee marque={marque} />
      
      {/* Hero Section */}
      <StockMarketHero 
        title={stockMarketData.hero_title}
        subtitle={stockMarketData.hero_subtitle}
      />

      {/* Why Choose Stock Market */}
      <WhyChoose 
        reasons={stockMarketData.why_stock_market} 
        title="Who Should Choose Stock Market?"
      />

      {/* Courses Section */}
      <StockMarketCourses courses={stockMarketData.courses} />

  

      <ReadyTake data={{
        title: "Ready to start your trading journey?",
        description: "Join SSEI today and master the art of stock market trading with expert guidance.",
        buttons: [
          {
            label: "Enroll Now",
            href: "/courses"
          },
          {
            label: "Get Free Demo",
            href: "/contact-us"
          }
        ]
      }} />

      <Footer data={homeContent?.footer} />
    </main>
  );
}