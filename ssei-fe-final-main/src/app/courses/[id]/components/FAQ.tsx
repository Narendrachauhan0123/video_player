const questionsAndAnswers = [
  {
    question: "What does “1.5× times” mean?",
    answer:
      "You get 50% extra watch time over the total video duration. Example: if the course has 100 hours of lectures, your total allowable watch time is 150 hours.",
  },
  {
    question: "Are there any restrictions on playing the videos?",
    answer:
      "Yes, to protect student data and content, playback is restricted on:\n\nDevice: The player can be installed on one dedicated laptop only.\n\nViews: Each video is limited by the view allowance mentioned for your course.\n\nNote: We strongly discourage installing the player on office laptops. If you do so, any playback issues are your responsibility and refunds/partial refunds won’t apply.",
  },
  {
    question: "Do I need the internet to watch classes?",
    answer:
      "Online App (streaming): Requires a stable internet connection on Android or laptop.\n\nDownload mode: Internet is needed to download and for light verification while viewing (data usage is minimal).\n\nPen Drive / Hard Disk: Internet is required once at the start for login & server check; not required thereafter.",
  },
  {
    question: "Can I start/stop a video whenever I want?",
    answer: "Yes. You can open and close videos any number of times within your view/time allowance.",
  },
  {
    question: "How will I receive order confirmation?",
    answer: "After successful payment, an invoice/confirmation email is sent to your registered email ID.",
  },
  {
    question: "What internet speed do you recommend for Online App/Download?",
    answer:
      "Minimum recommended speed is 1 Mbps. Use unlimited data for the best experience—mobile hotspots aren’t recommended.",
  },
  {
    question: "Are downloads restricted in the app?",
    answer:
      "No. You can download lectures in the app (subject to your course’s view/time policy and device limit).",
  },
];

export default function FAQ() {
  return (
    <div className="mx-auto w-full max-w-4xl my-12">
      <h3 className="text-3xl font-bold text-[#0A297A] text-center">FAQ</h3>
      <div className="mt-6 space-y-3">
        {questionsAndAnswers.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-[#E1E8F8] bg-white px-5 py-4 shadow-[0px_14px_40px_rgba(9,37,107,0.08)]"
          >
            <summary className="flex cursor-pointer items-center justify-between text-left text-lg font-semibold text-[#0A1F44]">
              {item.question}
              <span className="ml-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] text-[#0A297A] transition-transform duration-200 group-open:rotate-180">
                <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </summary>
            <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-[#4B5563]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
