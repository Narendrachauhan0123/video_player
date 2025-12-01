import Image from "next/image";
export default function ContactInfo() {
  const info = [
    {
      icon: "/svg/contactI1.svg",
      title: "Email",
      description:
        "Join our vibrant community for collaborative learning and support.",
      value: "info@ssei.co.in",
    },
    {
      icon: "/svg/contactI2.svg",
      title: "Call",
      description: "We're here to assist you with any inquiries.",
      value: "+91 75950 53300",
    },
    {
      icon: "/svg/contactI3.svg",
      title: "Location",
      description: "Visit us for in-person support and resources.",
      value: "6A, Elgin Rd, near Bhowanipore, Sreepally, Bhowanipore, Kolkata, West Bengal 700020, India",
    },
  ];

  return (
    <section className="bg-[#032B72] text-white py-12">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        {info.map((item, index) => (
          <div key={index}>
            <div className="flex h-10 w-10 mb-5 m-auto justify-center">
              <Image
                height={410}
                width={310}
                src={item.icon}
                alt="Sanjay Saraf"
                className=" shadow-md   object-contain"
              />
            </div>
            {/* <div className="text-4xl mb-4 text-orange-400">{item.icon}</div> */}
            <h3 className="text-3xl font-semibold mb-5">{item.title}</h3>
            <p className="mb-5">{item.description}</p>
            <p className="font-bold">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
