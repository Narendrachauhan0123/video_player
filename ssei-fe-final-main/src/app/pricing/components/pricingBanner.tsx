import Image from "next/image";

export default function PricingBanner() {
  return (
    <section className="bg-blue-50 w-full py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold text-color leading-tight">
            Affordable Pricing for <br /> Quality Education
          </h2>
          <p className="mt-4 text-base md:text-lg text-para-color">
            Explore our competitive pricing plans tailored to fit your
            educational needs and budget.
          </p>
        </div>

        <div className="flex justify-center md:justify-end">
          <Image
            src="/images/pricing-banner.png"
            alt="Happy student"
            width={600} // <-- Set the desired width
            height={400} // <-- Set the desired height
            className="rounded-lg max-w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}
