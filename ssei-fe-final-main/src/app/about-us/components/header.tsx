import { StoryData } from "../interface";

export default function AboutUsSection({ about }: { about: StoryData }) {
  // Ensure we have fallback values for all required fields
  const safeAbout = {
    headline: about?.headline,
    long_headline: about?.long_headline,
    title: about?.title,
    description: about?.description,
    vision: about?.vision,
    mission_title: about?.mission_title,
    mission_items: about?.mission_items,
    vision_mission_title: about?.vision_mission_title
  };

  return (
    <section className="bg-white py-8 md:py-16 px-4 mt-4">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto text-center mb-6 md:mb-16">
        <h1 className="text-6xl md:text-5xl lg:text-[52px] xl:text-[52px] font-bold text-gray-900 mb-4 md:mb-6">
          About Us
        </h1>
        <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-4 md:mb-6 px-2">
          {safeAbout.headline}
        </h2>
        <p className="text-gray-600 text-md text-md md:text-md leading-relaxed max-w-7xl mx-auto px-2">
          {safeAbout.long_headline}
        </p>
      </div>

      {/* Two Column Section */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-stretch">
          {/* Left Column - Our Journey */}
          <div className="bg-gray-50 border-[#CCCCCC] border-1 rounded-2xl md:rounded-3xl p-6 md:p-8 h-full flex flex-col">
            <h3 className="text-3xl md:text-3xl lg:text-3xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
              {safeAbout.title}
            </h3>
            <p className="text-gray-600 text-lg md:text-md leading-relaxed flex-grow">
              {safeAbout.description}
            </p>
          </div>

          {/* Right Column - Vision & Mission */}
          <div className="bg-gray-50 rounded-2xl md:rounded-3xl border-[#CCCCCC] border-1 p-6 md:p-8 h-full flex flex-col">
            <h3 className="text-2xl md:text-3xl lg:text-3xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
              {safeAbout.vision_mission_title}
            </h3>
            <div className="flex-grow">
              {safeAbout.mission_items?.length > 0 ? (
                <div className="space-y-2 md:space-y-3">
                  {safeAbout.mission_items.map((item) => (
                    <div key={item.id} className="flex items-start">
                      <p className="text-gray-600 text-lg md:text-lg leading-relaxed">{item.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <></>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}