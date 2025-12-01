interface ChallengeCardProps {
  heading: string;
  body: string;
}

export default function ChallengeCard({ heading, body }: ChallengeCardProps) {
  if(!body) return 
  return (
    <div className="group bg-[#F9F5ED] text-color font-semibold md:px-10 md:py-8  p-4  rounded-md transition-all duration-500 overflow-hidden">
      <div className="md:text-2xl text-lg">{heading}</div>
      <div dangerouslySetInnerHTML={{__html:body}}></div>
     {/* <ul className="md:hidden list-disc pl-5 mt-2 text-sm font-normal text-gray-800">
        {body.map((point, idx) => (
          <li className="text-sm" key={idx}>
            {point}
          </li>
        ))}
      </ul> */}
      
      {/* Desktop view - hover effect */}
      {/* <ul
        className="hidden md:block list-disc pl-5 mt-2 text-sm font-normal text-gray-800
        max-h-0 opacity-0 group-hover:max-h-96 group-hover:opacity-100
        transition-all duration-500 ease-in-out overflow-hidden"
      >
        {body.map((point, idx) => (
          <li className="text-lg" key={idx}>
            {point}
          </li>
        ))}
      </ul> */}
    </div>
  );
}
