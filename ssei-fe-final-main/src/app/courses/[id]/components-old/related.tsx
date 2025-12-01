import Image from "next/image";

export default function Related() {
  const relatedCourses = Array.from({ length: 3 }).map((_, i) => ({
    id: i,
    title: "CA Final Fm Revision",
    price: "$120",
    rating: 4.5,
    students: "20,000",
    badge: "Best Seller",
  }));
  return (
    <section className="mb-16">
      <h2 className="text-4xl font-semibold mb-15">Students also bought</h2>
      <div className="">
        {relatedCourses.map((course, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 divide-y-custom  pt-7 pb-7"
          >
            {/* <div className="w-16 h-16 bg-gray-200" /> */}
            <div>
              <Image
                src="/images/homePlace.png"
                alt="External"
                className="w-full"
                width={100}
                height={90}
              />
            </div>
            <div className="flex-grow ml-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-black text-3xl">
                  {course.title}
                </h3>
              </div>
              <div className="text-sm   text-gray-500 flex items-center gap-10 mt-10">
                <div className="bg-black text-white text-lg  px-2 py-0.5 ">
                  {course.badge}
                </div>
                <div className="flex ">
                  <div className="text-2xl self-center font-bold text-black">
                    {course.rating}
                  </div>
                  <div className="self-center ml-4">
                    <svg
                      width="18"
                      height="17"
                      viewBox="0 0 18 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.06088 14.0232L4.91088 16.5232C4.72754 16.6399 4.53588 16.6899 4.33588 16.6732C4.13588 16.6566 3.96088 16.5899 3.81088 16.4732C3.66088 16.3566 3.54421 16.2109 3.46088 16.0362C3.37754 15.8616 3.36088 15.6656 3.41088 15.4482L4.51088 10.7232L0.835876 7.54824C0.669209 7.39824 0.565209 7.22724 0.523876 7.03524C0.482542 6.84324 0.494876 6.65591 0.560876 6.47324C0.626876 6.29058 0.726876 6.14058 0.860876 6.02324C0.994876 5.90591 1.17821 5.83091 1.41088 5.79824L6.26088 5.37324L8.13588 0.923242C8.21921 0.723242 8.34854 0.573242 8.52388 0.473242C8.69921 0.373242 8.87821 0.323242 9.06088 0.323242C9.24354 0.323242 9.42254 0.373242 9.59788 0.473242C9.77321 0.573242 9.90254 0.723242 9.98588 0.923242L11.8609 5.37324L16.7109 5.79824C16.9442 5.83158 17.1275 5.90658 17.2609 6.02324C17.3942 6.13991 17.4942 6.28991 17.5609 6.47324C17.6275 6.65658 17.6402 6.84424 17.5989 7.03624C17.5575 7.22824 17.4532 7.39891 17.2859 7.54824L13.6109 10.7232L14.7109 15.4482C14.7609 15.6649 14.7442 15.8609 14.6609 16.0362C14.5775 16.2116 14.4609 16.3572 14.3109 16.4732C14.1609 16.5892 13.9859 16.6559 13.7859 16.6732C13.5859 16.6906 13.3942 16.6406 13.2109 16.5232L9.06088 14.0232Z"
                        fill="black"
                      />
                    </svg>{" "}
                  </div>
                </div>

                <div className="flex">
                  <div className="self-center">
                    <svg
                      width="30"
                      height="28"
                      viewBox="0 0 34 28"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.40381 4.625L10.9976 1.5L19.5913 4.625L15.6851 6.96875V9.3125C15.6851 9.3125 14.6429 8.53125 10.9976 8.53125C7.35225 8.53125 6.31006 9.3125 6.31006 9.3125V6.96875L2.40381 4.625ZM2.40381 4.625V10.875"
                        stroke="black"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M15.6851 8.53125V9.92031C15.6851 12.6047 13.5866 14.7812 10.9976 14.7812C8.40849 14.7812 6.31006 12.6047 6.31006 9.92031V8.53125M22.4319 12.4844C22.4319 12.4844 23.1897 11.9328 25.8413 11.9328C28.4929 11.9328 29.2507 12.4828 29.2507 12.4828M22.4319 12.4844V10.875L19.5913 9.3125L25.8413 6.96875L32.0913 9.3125L29.2507 10.875V12.4828M22.4319 12.4844V12.9344C22.4319 13.8386 22.7911 14.7058 23.4305 15.3452C24.0699 15.9845 24.9371 16.3437 25.8413 16.3438C26.7455 16.3437 27.6127 15.9845 28.2521 15.3452C28.8915 14.7058 29.2507 13.8386 29.2507 12.9344V12.4828M23.4976 26.5H29.2866C30.4944 26.5 31.4538 25.9125 32.3163 25.0906C34.0819 23.4094 31.1835 22.0656 30.0788 21.4078C29.0964 20.8279 28.0055 20.4557 26.8735 20.3141C25.7415 20.1724 24.5926 20.2644 23.4976 20.5844M5.34912 20.1344C3.87568 20.9578 0.0116197 22.6375 2.36474 24.7391C3.51474 25.7656 4.79443 26.5 6.40537 26.5H15.5897C17.1991 26.5 18.4804 25.7656 19.6304 24.7391C21.9835 22.6375 18.1194 20.9578 16.646 20.1344C13.1897 18.2047 8.80537 18.2047 5.34912 20.1344Z"
                        stroke="black"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="font-18 self-center ml-3 text-black font-bold">
                    {course.students}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex">
              <div>
                <p className="font-semibold mr-10 text-3xl">{course.price}</p>
              </div>
              <div>
                <svg
                  width="25"
                  height="30"
                  viewBox="0 0 29 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.5 36V4C0.5 2.9 0.892 1.95867 1.676 1.176C2.46 0.393333 3.40133 0.00133333 4.5 0H24.5C25.6 0 26.542 0.392 27.326 1.176C28.11 1.96 28.5013 2.90133 28.5 4V36L14.5 30L0.5 36Z"
                    fill="black"
                  />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
