import OurRanks from "app/components/our-ranks";

interface CAStudentReviewsProps {
  level: "foundation" | "intermediate" | "final";
  students?: any[];
}

const levelContent = {
  "foundation": {
    title: "Our CA Toppers",
    description:
      "SSEI's comprehensive classes, structured notes, question banks, and mock tests make the journey achievable for all the students.",
    subtitle: "Verified achievements from our substance-based methodology.",
  },
  "intermediate": {
    title: "Our CA Toppers",
    description:
      "SSEI's comprehensive classes, structured notes, question banks, and mock tests make the journey achievable for all the students.",
    subtitle: "Verified achievements from our substance-based methodology.",
  },
  "final": {
    title: "Our CA Toppers",
    description:
      "SSEI's comprehensive classes, structured notes, question banks, and mock tests make the journey achievable for all the students.",
    subtitle: "Verified achievements from our substance-based methodology.",
  },
};

export default function CAStudentReviews({ level, students = [] }: CAStudentReviewsProps) {
  const content = levelContent[level] || levelContent["foundation"];

  return (
    <OurRanks
      tag="CA"
      showtabs={false}
      students={students}
      title={content.title}
      subtitle={content.subtitle}
      description={content.description}
    />
  );
}

