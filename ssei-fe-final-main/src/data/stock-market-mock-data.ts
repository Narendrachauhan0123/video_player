export interface StockMarketCourse {
  course_id: number | string;
  id?: number;
  tag?: string;
  images?: string;
  title?: string;
  subtitle?: string;
  description: string;
  students?: number;
  price?: number;
  level?: string;
  time?: string;
}

export interface StockMarketData {
  about: string;
  hero_title: string;
  hero_subtitle: string;
  why_stock_market: Array<{
    title: string;
    description: string;
  }>;
  courses: StockMarketCourse[];
  benefits: Array<{
    title: string;
    description: string;
    icon?: string;
  }>;
}

export const getStockMarketData = (): StockMarketData => {
  return {
    about: "Learn to trade with confidence through SSEI's NSE-certified stock market courses. From beginner to advanced, gain hands-on experience, expert mentorship, and practical strategies on equities, derivatives, and risk management to build real-world trading skills.",
    hero_title: "Learn to Trade the Smart Way with SSEI's Stock Market Programs",
    hero_subtitle: "Learn to trade with confidence through SSEI's NSE-certified stock market courses. From beginner to advanced, gain hands-on experience, expert mentorship, and practical strategies on equities, derivatives, and risk management to build real-world trading skills.",
    why_stock_market: [
      {
        title: "Comprehensive & Structured Learning",
        description: "Complete curriculum covering technical analysis, fundamental analysis, and practical trading strategies."
      },
      {
        title: "Hands-On Practical Training",
        description: "Real market trading experience with live market sessions and portfolio management."
      },
      {
        title: "Expert-Led Mentorship",
        description: "Learn from experienced traders and market experts with proven track records."
      },
      {
        title: "Flexible, Beginner-Friendly Format",
        description: "Designed for beginners with flexible timing options to fit your schedule."
      },
      {
        title: "Personalized Support & Doubt Solving",
        description: "One-on-one guidance and personalized support throughout your learning journey."
      },
      {
        title: "Advanced Tools & Risk Management Techniques",
        description: "Master professional trading tools and learn effective risk management strategies."
      }
    ],
    courses: [
      {
        course_id: "futures-options-simplified",
        id: 1,
        tag: "Stock Market",
        title: "Futures & Options Simplified Program",
        description: "Boost your CA Final AFM prep with SSEI's Fast Track Exam Oriented course C-175",
        price: 12000,
        images: "/images/course1.png",
        students: 150,
        level: "Intermediate"
      },
      {
        course_id: "visual-trading-technical",
        id: 2,
        tag: "Stock Market",
        title: "Visual Trading - Technical Analysis Program",
        description: "Boost your CA Final AFM prep with SSEI's Fast Track Exam Oriented course C-175",
        price: 16000,
        images: "/images/course2.png",
        students: 200,
        level: "Advanced"
      },
      {
        course_id: "stock-market-foundation",
        id: 3,
        tag: "Stock Market",
        title: "Stock Market Foundation Program",
        description: "Boost your CA Final AFM prep with SSEI's Fast Track Exam Oriented course C-175",
        price: 999,
        images: "/images/course3.png",
        students: 300,
        level: "Beginner"
      },
      {
        course_id: "team-trading-mentorship",
        id: 4,
        tag: "Stock Market",
        title: "Team Trading - Mentorship Program on Future Trading",
        description: "Boost your CA Final AFM prep with SSEI's Fast Track Exam Oriented course C-175",
        price: 35000,
        images: "/images/course1.png",
        students: 50,
        level: "Expert"
      },
      {
        course_id: "team-trading-algo",
        id: 5,
        tag: "Stock Market",
        title: "Team Trading - Mentorship Program on Algo Trading & Technical Analysis",
        description: "Boost your CA Final AFM prep with SSEI's Fast Track Exam Oriented course C-175",
        price: 55000,
        images: "/images/course2.png",
        students: 30,
        level: "Expert"
      },
      {
        course_id: "derpo-trading-advanced",
        id: 6,
        tag: "Stock Market",
        title: "DERPO Trading - Advanced Options Strategies",
        description: "Boost your CA Final AFM prep with SSEI's Fast Track Exam Oriented course C-175",
        price: 25000,
        images: "/images/course3.png",
        students: 75,
        level: "Advanced"
      }
    ],
    benefits: [
      {
        title: "Comprehensive & Structured Learning",
        description: "Complete curriculum designed by market experts with structured progression from basics to advanced concepts.",
        icon: "📚"
      },
      {
        title: "Hands-On Practical Training",
        description: "Real market experience with live trading sessions and hands-on portfolio management practice.",
        icon: "💼"
      },
      {
        title: "Expert-Led Mentorship",
        description: "Learn directly from successful traders and market professionals with proven track records.",
        icon: "👨‍🏫"
      },
      {
        title: "Flexible, Beginner-Friendly Format",
        description: "Courses designed for all levels with flexible scheduling to accommodate your lifestyle.",
        icon: "⏰"
      },
      {
        title: "Personalized Support & Doubt Solving",
        description: "Individual attention with dedicated support for all your queries and learning needs.",
        icon: "🤝"
      },
      {
        title: "Advanced Tools & Risk Management",
        description: "Access to professional trading tools and comprehensive risk management training.",
        icon: "⚡"
      }
    ]
  };
};