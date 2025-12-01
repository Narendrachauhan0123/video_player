// import ChallengeCard from "./ChallengeCard";

import { Advantage } from "interfaces/ca";
import ChallengeCard from "./ChillengeCard";

// interface Challenge {
//   heading: string;
//   body: string[];
// }

interface ChallengesSectionProps {
  title?: string;
  subtitle?: string;
  primaryChallenges?: Advantage[];
  secondaryChallenges?: Advantage[];
  advantages:Advantage[]
}

export default function ChallengesSection({
  title,
  subtitle,
  primaryChallenges,
  secondaryChallenges = [],
}: ChallengesSectionProps) {
  return (
    <section className="bg-white pb-10 md:pb-0 md:pt-0 pt-10  md:h-[37rem] overflow-hidden  px-4">
      <div className="container mx-auto">
        <h2 className=" text-center md:text-left md:text-5xl text-2xl font-bold text-color md:mb-6">
          {title}
        </h2>
        <p className="text-color text-center md:text-left  font-bold md:font-20 text-sm mt-4 md:mt-0 mx-auto mb-10">{subtitle}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {primaryChallenges?.map((item, index) => (
            <div key={index}>
              <ChallengeCard heading={item.title} body={item.content} />
              {secondaryChallenges[index] && (
                <div className="mt-4">
                  <ChallengeCard
                    heading={secondaryChallenges[index].title}
                    body={secondaryChallenges[index].content}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
