import OurRanks from "app/components/our-ranks";

interface FRMStudentReviewsProps {
  level: "part-1" | "part-2";
  students?: any[];
}

const levelContent = {
  "part-1": {
    title: "SSEI Spotlight - FRM Student Reviews",
    description:"SSEI’s comprehensive classes, structured notes, question banks, and mock tests make the journey achievable for even beginners and non-finance students",
    subtitle: "Verified achievements from our substance-based methodology.",
  },
  "part-2": {
    title: "SSEI Spotlight - FRM Student Reviews",
    description:"SSEI’s comprehensive classes, structured notes, question banks, and mock tests make the journey achievable for even beginners and non-finance students.",
    subtitle: "Verified achievements from our substance-based methodology.",
  },
};

export default function FRMStudentReviews({ level, students = [] }: FRMStudentReviewsProps) {
  const content = levelContent[level] || levelContent["part-1"];

  return (
    <OurRanks
      tag="FRM"
      showtabs={false}
      students={students}
      title={content.title}
      subtitle={content.subtitle}
      description={content.description}
    />
  );
}

