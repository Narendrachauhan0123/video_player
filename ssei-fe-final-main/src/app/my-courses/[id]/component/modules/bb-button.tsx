import { get } from "api/course";
import { FUNCTIONS } from "api/endpoints";
import { IModule } from "interfaces/course";
import { useEffect, useState } from "react";

export default function BbButton({ module }: { module: IModule }) {
  const [bbUrl, setBbUrl] = useState<string | null>(null);

  async function getBBURl(moduleId: number) {
    const res = await get<any>(FUNCTIONS.course.getBBUrl, { cmid: moduleId });
    setBbUrl(res.join_url);
  }

  useEffect(() => {
    getBBURl(module.id);
  }, [module]);

  return (
    <div className="max-w-md mx-auto  p-10 bg-white  rounded-2xl  ">
      <h2 className="text-xl font-semibold text-gray-800 mb-2 flex items-center">
        📅 Live Session
      </h2>
      <p className="text-gray-600 mb-4">
        Join your scheduled live meeting for this module. Please make sure you
        are on time.
      </p>
      {bbUrl ? (
        <button
          onClick={() => window.open(bbUrl, "_blank")}
          className="w-full py-3 px-5 bg-blue-600 text-white font-medium rounded-xl 
                     shadow hover:bg-blue-700 active:scale-95 transition duration-200"
        >
          🚀 Join Meeting
        </button>
      ) : (
        <p className="text-sm text-gray-500 italic">No meeting link available</p>
      )}
    </div>
  );
}
