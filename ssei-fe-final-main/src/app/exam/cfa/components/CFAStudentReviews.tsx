import OurRanks from "app/components/our-ranks";

interface CFAStudentReviewsProps {
  level: "level-1" | "level-2" | "level-3";
  students?: any[];
}

const levelContent = {
  "level-1": {
    title: "SSEI Spotlight - CFA Level 1 Student Reviews",
    description:"SSEI’s well-structured CFA classes, notes, question banks, and mock tests make the CFA journey achievable for even beginners and non-finance students.",
    subtitle: "Sanjay Saraf Sir’s substance-based methodology gets you the results!",
  },
  "level-2": {
    title: "SSEI Spotlight - CFA Level 2 Student Reviews",
    description:"SSEI’s comprehensive classes, structured notes, question banks, mock tests, and personally graded essays for CFA Level 2 make the journey achievable for even beginners and non-finance students.",
    subtitle: "Sanjay Saraf Sir’s substance-based methodology gets you the results! ",
  },
  "level-3": {
    title: "SSEI Spotlight - CFA Level 3 Student Reviews",
    description:"SSEI’s comprehensive classes, structured notes, question banks, mock tests, and personally graded essays for CFA Level 3 make the journey achievable for even beginners and non-finance students.",
    subtitle: "Sanjay Saraf Sir’s substance-based methodology gets you the results! ",
  },
};

export default function CFAStudentReviews({ level, students = [] }: CFAStudentReviewsProps) {
  const content = levelContent[level] || levelContent["level-1"];

  return (
    <OurRanks
      tag="CFA"
      showtabs={false}
      students={students}
      title={content.title}
      subtitle={content.subtitle}
      description={content.description}
    />
  );
}

