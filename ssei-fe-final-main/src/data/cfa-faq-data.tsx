import { FAQItem } from "app/exam/components/ExamFAQ";

export const cfaLevel1FAQs: FAQItem[] = [
  {
    question: "Is the CFA course tough to crack?",
    answer: `The CFA course is rigorous and rewards consistent effort plus genuine interest in finance. At SSEI, our goal isn't just to help you clear the exam—we teach in a substance-based, application-oriented way so you develop real understanding that supports a strong finance career after you pass.

In SSEI's CFA classes, each learning module is covered in depth with 6–7 lectures, audio summaries, class notes, in-class questions, homework, weekly/topic-wise mock tests, and regular Zoom doubt-solving sessions, so no student is left behind.

Students who stay engaged through the complete plan consistently perform well. In short, the CFA course is demanding, but with SSEI's structured CFA coaching and systematic mocks, it's absolutely achievable.`,
  },
  {
    question: "When are the CFA Level 1 exam dates?",
    answer: (
      <div>
        <p className="mb-4">There are 4 CFA Level 1 Exam windows:</p>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">CFA Level 1 Exam Window</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Exam Dates</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Registration Opens</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Early Bird Registration Deadline</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Registration Closes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Feb 2026</td>
                <td className="border border-gray-300 px-4 py-2">Feb 2-8, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Apr 29, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Jul 7, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Oct 29, 2025</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">May 2026</td>
                <td className="border border-gray-300 px-4 py-2">May 12-18, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Aug 12, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Oct 14, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Feb 12, 2026</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Aug 2026</td>
                <td className="border border-gray-300 px-4 py-2">Aug 18-24, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Nov 11, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Jan 21, 2026</td>
                <td className="border border-gray-300 px-4 py-2">May 6, 2026</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Nov 2026</td>
                <td className="border border-gray-300 px-4 py-2">Nov 11-17, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Feb 11, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Not announced yet</td>
                <td className="border border-gray-300 px-4 py-2">Aug 11, 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm italic">
          Note: There is a USD 250 fee to reschedule your exam appointment within your exam window.
        </p>
      </div>
    ),
  },
  {
    question: "Does SSEI provide CFA Level 1 books or study material?",
    answer: `Yes, SSEI provides two hard-copy books of topic-wise mock tests. With our CFA classes, you also get systematic revision + question solving and audio summaries for quick reinforcement—helpful alongside your chosen CFA Level 1 study material.`,
  },
  {
    question: "What are the CFA Level 1 fees (including CFA Level 1 fees in India)?",
    answer: `CFA Level 1 early bird fees - $1140  
The standard Level 1 fee - $1490  `,
  },
  {
    question: "Does CFA offer scholarships?",
    answer: (
      <div>
        <p className="mb-4">
          Yes. The CFA Institute (CFAI) offers scholarships that include a waived enrollment fee and discounted registration. There are 3 types of CFA scholarships available:
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Scholarship Type</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Access Scholarship (CFA)</td>
                <td className="border border-gray-300 px-4 py-2">
                  For candidates who may not be able to afford the CFA program fees and who are not currently registered for a CFA exam.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Student Scholarship (CFA)</td>
                <td className="border border-gray-300 px-4 py-2">
                  For students enrolled at an affiliated university who are not currently registered for a CFA exam.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Professor Scholarship (CFA)</td>
                <td className="border border-gray-300 px-4 py-2">
                  For full-time college/university faculty or administrators/department heads who teach a minimum number of credit hours at qualified institutions and are not currently registered for a CFA exam.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="font-semibold">All CFA scholarships include a waived enrollment fee and discounted registration</p>
        <p className="mt-2">General eligibility: NOT eligible if currently registered for the CFA exam or waiting for CFA results</p>
      </div>
    ),
  },
  {
    question: "How to apply for the CFA Access Scholarship?",
    answer: (
      <div>
        <p className="mb-4">
          The Access Scholarship CFA reduces your CFA Program exam registration to USD 400 (plus applicable tax). There are four CFA scholarship windows each year, aligned to the CFA exam windows.
        </p>
        <h4 className="font-semibold mb-2">CFA Scholarship Application Windows:</h4>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Window</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Opens</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Closes</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Decision</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">February 2026 — CFA Levels 1 & 3</td>
                <td className="border border-gray-300 px-4 py-2">29 Apr 2025</td>
                <td className="border border-gray-300 px-4 py-2">19 May 2025</td>
                <td className="border border-gray-300 px-4 py-2">16 Jun 2025</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">May 2026 — CFA Levels 1 & 2</td>
                <td className="border border-gray-300 px-4 py-2">12 Aug 2025</td>
                <td className="border border-gray-300 px-4 py-2">1 Sep 2025</td>
                <td className="border border-gray-300 px-4 py-2">30 Sep 2025</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">August 2026 — CFA Levels 1, 2 & 3</td>
                <td className="border border-gray-300 px-4 py-2">11 Nov 2025</td>
                <td className="border border-gray-300 px-4 py-2">1 Dec 2025</td>
                <td className="border border-gray-300 px-4 py-2">7 Jan 2026</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">November 2026 — CFA Levels 1 & 2</td>
                <td className="border border-gray-300 px-4 py-2">11 Feb 2026</td>
                <td className="border border-gray-300 px-4 py-2">3 Mar 2026</td>
                <td className="border border-gray-300 px-4 py-2">31 Mar 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mb-2">
          <span className="font-semibold">Eligibility:</span> You must meet CFA Program requirements (see Access Scholarship Rules for full details - <a href="https://www.cfainstitute.org/programs/cfa-program/scholarships/access#how-do-i-apply-" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">link</a>).
        </p>
        <h4 className="font-semibold mb-2">How to apply:</h4>
        <ul className="list-disc list-inside space-y-1">
          <li>Apply during the window listed above using the <a href="https://cfai.smapply.io/prog/access_scholarship_may_exam/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">link here</a>.</li>
          <li>Log in on a computer (the application can&apos;t be completed on mobile devices).</li>
          <li>You&apos;ll receive a confirmation email after submitting.</li>
        </ul>
      </div>
    ),
  },
  {
    question: "Confused about CFA vs CA. Which course should I choose?",
    answer: `Both these courses are great choices. CFA builds in-depth knowledge in investment management, while CA focuses on accounting, regulation, and taxation. Choose based on the depth you want to build:
If markets, valuation, QM, and real-world finance excite you, CFA is a strong fit.
If your interest is accounting and compliance, CA aligns better.

Both can complement long-term goals, but the decision should match your passion and willingness to put in sustained work.`,
  },
  {
    question: "How to register for CFA Exams?",
    answer: (
      <div>
        <p className="mb-4">
          CFA exams run on a quarterly schedule each year—Level 1 is offered each quarter, Level 2 three times, and Level 3 twice.
        </p>
        <p className="mb-4">Registration is a simple two-step process.</p>
        <div className="mb-4">
          <p className="font-semibold mb-2">Step 1 — Register for your exam</p>
          <p>
            Sign up for your chosen CFA Level (Level 1, Level 2, or Level 3) through the official CFA Program portal using the{" "}
            <a 
              href="https://cfai.smapply.io/prog/access_scholarship_may_exam/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-600 hover:underline"
            >
              link here
            </a>.
          </p>
        </div>
        <div>
          <p className="font-semibold mb-2">Step 2 — Schedule your appointment</p>
          <p>
            Once your registration and payment are complete, a &quot;Schedule your exam&quot; option appears in your CFA Program tile. This opens the Prometric scheduling tool, where you can choose from available test centers, dates, and times.
          </p>
        </div>
      </div>
    ),
  },
  {
    question: "What is the CFA Level 1 Results Timeline?",
    answer: (
      <div>
        <p>
          Expect your CFA exam results 5–8 weeks after your exam window closes. The CFA Institute will email you when your official results are ready. Your outcome will be &quot;pass&quot; or &quot;fail&quot;, along with topic-level performance and an overall scale score so you can compare your performance to the Minimum Passing Score. (Candidates who pass Level 3 do not receive detailed results.) - You can check your result using the{" "}
          <a 
            href="https://examresult.cfainstitute.org/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-blue-600 hover:underline"
          >
            link here
          </a>.
        </p>
      </div>
    ),
  },
];

export const cfaLevel2FAQs: FAQItem[] = [
  {
    question: "When are the CFA Level 2 exam dates?",
    answer: (
      <div>
        <p className="mb-4">There are 3 CFA Level 2 Exam windows:</p>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">CFA Level 2 Exam Window</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Exam Dates</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Registration Opens</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Early Bird Registration Deadline</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Registration Closes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">May 2026</td>
                <td className="border border-gray-300 px-4 py-2">May 19-23, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Aug 12, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Oct 14, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Feb 12, 2026</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Aug 2026</td>
                <td className="border border-gray-300 px-4 py-2">Aug 25-29, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Nov 11, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Jan 21, 2026</td>
                <td className="border border-gray-300 px-4 py-2">May 6, 2026</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Nov 2026</td>
                <td className="border border-gray-300 px-4 py-2">Nov 18-22, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Feb 11, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Not announced yet</td>
                <td className="border border-gray-300 px-4 py-2">Aug 11, 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    question: "Does SSEI provide CFA Level 2 books or study material?",
    answer: `Yes, SSEI provides two hard-copy books of topic-wise mock tests. With our CFA classes, you also get systematic revision + question solving and audio summaries for quick reinforcement—helpful alongside your chosen CFA Level 2 study material.`,
  },
  {
    question: "What are the CFA Level 2 fees (including CFA Level 2 fees in India)?",
    answer: `CFA Level 2 early bird fees - $1140  
The standard Level 2 fee - $1490  `,
  },
  {
    question: "Does CFA offer scholarships?",
    answer: (
      <div>
        <p className="mb-4">
          Yes. The CFA Institute (CFAI) offers scholarships that include a waived enrollment fee and discounted registration. There are 3 types of CFA scholarships available:
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Scholarship Type</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Access Scholarship (CFA)</td>
                <td className="border border-gray-300 px-4 py-2">
                  For candidates who may not be able to afford the CFA program fees and who are not currently registered for a CFA exam.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Student Scholarship (CFA)</td>
                <td className="border border-gray-300 px-4 py-2">
                  For students enrolled at an affiliated university who are not currently registered for a CFA exam.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Professor Scholarship (CFA)</td>
                <td className="border border-gray-300 px-4 py-2">
                  For full-time college/university faculty or administrators/department heads who teach a minimum number of credit hours at qualified institutions and are not currently registered for a CFA exam.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="font-semibold">All CFA scholarships include a waived enrollment fee and discounted registration</p>
        <p className="mt-2">General eligibility: NOT eligible if currently registered for the CFA exam or waiting for CFA results</p>
      </div>
    ),
  },
  {
    question: "How to apply for the CFA Access Scholarship?",
    answer: (
      <div>
        <p className="mb-4">
          The Access Scholarship CFA reduces your CFA Program exam registration to USD 400 (plus applicable tax). There are four scholarship windows each year, aligned to the CFA exam windows.
        </p>
        <h4 className="font-semibold mb-2">Application Windows:</h4>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Window</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Opens</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Closes</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Decision</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">February 2026 — CFA Levels 1 & 3</td>
                <td className="border border-gray-300 px-4 py-2">29 Apr 2025</td>
                <td className="border border-gray-300 px-4 py-2">19 May 2025</td>
                <td className="border border-gray-300 px-4 py-2">16 Jun 2025</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">May 2026 — CFA Levels 1 & 2</td>
                <td className="border border-gray-300 px-4 py-2">12 Aug 2025</td>
                <td className="border border-gray-300 px-4 py-2">1 Sep 2025</td>
                <td className="border border-gray-300 px-4 py-2">30 Sep 2025</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">August 2026 — CFA Levels 1, 2 & 3</td>
                <td className="border border-gray-300 px-4 py-2">11 Nov 2025</td>
                <td className="border border-gray-300 px-4 py-2">1 Dec 2025</td>
                <td className="border border-gray-300 px-4 py-2">7 Jan 2026</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">November 2026 — CFA Levels 1 & 2</td>
                <td className="border border-gray-300 px-4 py-2">11 Feb 2026</td>
                <td className="border border-gray-300 px-4 py-2">3 Mar 2026</td>
                <td className="border border-gray-300 px-4 py-2">31 Mar 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mb-2">
          <span className="font-semibold">Eligibility:</span> You must meet CFA Program requirements (see Access Scholarship Rules for full details - <a href="https://www.cfainstitute.org/programs/cfa-program/scholarships/access#how-do-i-apply-" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">link</a>).
        </p>
        <h4 className="font-semibold mb-2">CFA Access Scholarship application procedure:</h4>
        <ul className="list-disc list-inside space-y-1">
          <li>Apply during the window listed above using the <a href="https://cfai.smapply.io/prog/access_scholarship_may_exam/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">link here</a>.</li>
          <li>Log in on a computer (the application can&apos;t be completed on mobile devices).</li>
          <li>You&apos;ll receive a confirmation email after submitting.</li>
        </ul>
      </div>
    ),
  },
  {
    question: "Confused about CFA vs CA. Which course should I choose?",
    answer: `Both these courses are great choices. CFA builds in-depth knowledge in investment management, while CA focuses on accounting, regulation, and taxation. Choose based on the depth you want to build:
If markets, valuation, QM, and real-world finance excite you, CFA is a strong fit.
If your interest is accounting and compliance, CA aligns better.

Both can complement long-term goals, but the decision should match your passion and willingness to put in sustained work.`,
  },
  {
    question: "How to register for CFA Exams?",
    answer: (
      <div>
        <p className="mb-4">
          CFA exams run on a quarterly schedule each year—Level 1 is offered each quarter, Level 2 three times, and Level 3 twice.
        </p>
        <p className="mb-4">Registration is a simple two-step process.</p>
        <div className="mb-4">
          <p className="font-semibold mb-2">Step 1 — Register for your exam</p>
          <p>
            Sign up for your chosen CFA Level (Level 1, Level 2, or Level 3) through the official CFA Program portal using the{" "}
            <a 
              href="https://azprdb2c1.b2clogin.com/azprdb2c1.onmicrosoft.com/b2c_1a_customer_cfa_signup_signin_b2clogin/oauth2/v2.0/authorize?client_id=d8271d90-03f4-4a21-893c-27d846921885&redirect_uri=https%3A%2F%2Fcfaprogram.cfainstitute.org%2Fsignin-oidc&response_type=id_token&scope=openid%20profile%20offline_access%20d8271d90-03f4-4a21-893c-27d846921885&max_age=1800&response_mode=form_post&nonce=638643390754556755.MmViYjRkN2QtYmRkZS00OWY1LTkyNzctMDFmNzNlZDRlYTNjNTkwMjI0MDQtMTk1NC00M2QwLTk1ZjctODI0ODNhZGM1MTgx&state=CfDJ8M7Y4chUVbdLio-YEXuD_2NdgaLTtDAutTHLX9P3qBHZh44d2WcvFr0jhfCZmATKBoqDOwTYBXVb3_YZZZy4Hf5AjjLyHzZvT9t7xU79dfzpOX_l78E5cIqlg6a34G4YmDeNwQ7RO7LYykz8XfLK-dYDYlCwb9i1O8L63JR-D7-S3MTHQIAMUMWbdV7iOm_fdDU6L6JDQ4hvWGUqRV9RCPuVee9VgDppBtTNpKfYF2nTC28kvYWl0a5SrLJsDYAT5k5EAQ4ewI7x8bsWM44G9O4NWBNMjEDdsCetTC08y5fez8vykpWt9fgwyqXSebX1Zw&x-client-SKU=ID_NETSTANDARD2_0&x-client-ver=6.10.0.0" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-600 hover:underline"
            >
              link here
            </a>.
          </p>
        </div>
        <div>
          <p className="font-semibold mb-2">Step 2 — Schedule your appointment</p>
          <p>
            Once your registration and payment are complete, a &quot;Schedule your exam&quot; option appears in your CFA Program tile. This opens the Prometric scheduling tool, where you can choose from available test centers, dates, and times.
          </p>
        </div>
      </div>
    ),
  },
  {
    question: "What is the CFA Level 2 Results Timeline?",
    answer: (
      <div>
        <p>
          Expect your CFA exam results 5–8 weeks after your exam window closes. The CFA Institute will email you when your official results are ready. Your outcome will be &quot;pass&quot; or &quot;fail&quot;, along with topic-level performance and an overall scale score so you can compare your performance to the Minimum Passing Score. (Candidates who pass Level 3 do not receive detailed results.) - You can check your result using the{" "}
          <a 
            href="https://examresult.cfainstitute.org/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-blue-600 hover:underline"
          >
            link here
          </a>.
        </p>
      </div>
    ),
  },
];

export const cfaLevel3FAQs: FAQItem[] = [
  {
    question: "When are the CFA Level 3 exam dates?",
    answer: (
      <div>
        <p className="mb-4">There are 2 CFA Level 3 Exam windows:</p>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">CFA Level 2 Exam Window</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Exam Dates</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Registration Opens</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Early Bird Registration Deadline</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Registration Closes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Feb 2026</td>
                <td className="border border-gray-300 px-4 py-2">Feb 29-1, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Apr 29, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Jul 7, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Oct 29, 2025</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Aug 2026</td>
                <td className="border border-gray-300 px-4 py-2">Aug 13-17, 2026</td>
                <td className="border border-gray-300 px-4 py-2">Nov 11, 2025</td>
                <td className="border border-gray-300 px-4 py-2">Jan 21, 2026</td>
                <td className="border border-gray-300 px-4 py-2">May 6, 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    question: "Does SSEI provide CFA Level 3 books or study material?",
    answer: `Yes, SSEI provides two hard-copy books of topic-wise mock tests. With our CFA classes, you also get systematic revision + question solving and audio summaries for quick reinforcement—helpful alongside your chosen CFA Level 3 study material.`,
  },
  {
    question: "What are the CFA Level 3 fees (including CFA Level 3 fees in India)?",
    answer: `CFA Level 3 early bird fees - $1240  
The standard Level 3 fee - $1590  `,
  },
  {
    question: "Does CFA offer scholarships?",
    answer: (
      <div>
        <p className="mb-4">
          Yes. The CFA Institute (CFAI) offers scholarships that include a waived enrollment fee and discounted registration. There are 3 types of CFA scholarships available:
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Scholarship Type</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Access Scholarship (CFA)</td>
                <td className="border border-gray-300 px-4 py-2">
                  For candidates who may not be able to afford the CFA program fees and who are not currently registered for a CFA exam.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Student Scholarship (CFA)</td>
                <td className="border border-gray-300 px-4 py-2">
                  For students enrolled at an affiliated university who are not currently registered for a CFA exam.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Professor Scholarship (CFA)</td>
                <td className="border border-gray-300 px-4 py-2">
                  For full-time college/university faculty or administrators/department heads who teach a minimum number of credit hours at qualified institutions and are not currently registered for a CFA exam.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="font-semibold">All CFA scholarships include a waived enrollment fee and discounted registration</p>
        <p className="mt-2">General eligibility: NOT eligible if currently registered for the CFA exam or waiting for CFA results</p>
      </div>
    ),
  },
  {
    question: "How to apply for the CFA Access Scholarship?",
    answer: (
      <div>
        <p className="mb-4">
          The Access Scholarship CFA reduces your CFA Program exam registration to USD 400 (plus applicable tax). There are four scholarship windows each year, aligned to the CFA exam windows.
        </p>
        <h4 className="font-semibold mb-2">Application Windows:</h4>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Window</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Opens</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Closes</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Decision</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">February 2026 — CFA Levels 1 & 3</td>
                <td className="border border-gray-300 px-4 py-2">29 Apr 2025</td>
                <td className="border border-gray-300 px-4 py-2">19 May 2025</td>
                <td className="border border-gray-300 px-4 py-2">16 Jun 2025</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">May 2026 — CFA Levels 1 & 2</td>
                <td className="border border-gray-300 px-4 py-2">12 Aug 2025</td>
                <td className="border border-gray-300 px-4 py-2">1 Sep 2025</td>
                <td className="border border-gray-300 px-4 py-2">30 Sep 2025</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">August 2026 — CFA Levels 1, 2 & 3</td>
                <td className="border border-gray-300 px-4 py-2">11 Nov 2025</td>
                <td className="border border-gray-300 px-4 py-2">1 Dec 2025</td>
                <td className="border border-gray-300 px-4 py-2">7 Jan 2026</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">November 2026 — CFA Levels 1 & 2</td>
                <td className="border border-gray-300 px-4 py-2">11 Feb 2026</td>
                <td className="border border-gray-300 px-4 py-2">3 Mar 2026</td>
                <td className="border border-gray-300 px-4 py-2">31 Mar 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mb-2">
          <span className="font-semibold">Eligibility:</span> You must meet CFA Program requirements (see Access Scholarship Rules for full details - <a href="#" className="text-blue-600 hover:underline">link</a>).
        </p>
        <h4 className="font-semibold mb-2">CFA Access Scholarship application procedure:</h4>
        <ul className="list-disc list-inside space-y-1">
          <li>Apply during the window listed above using the <a href="#" className="text-blue-600 hover:underline">link here</a>.</li>
          <li>Log in on a computer (the application can&apos;t be completed on mobile devices).</li>
          <li>You&apos;ll receive a confirmation email after submitting.</li>
        </ul>
      </div>
    ),
  },
  {
    question: "Confused about CFA vs CA. Which course should I choose?",
    answer: `Both these courses are great choices. CFA builds in-depth knowledge in investment management, while CA focuses on accounting, regulation, and taxation. Choose based on the depth you want to build:
If markets, valuation, QM, and real-world finance excite you, CFA is a strong fit.
If your interest is accounting and compliance, CA aligns better.

Both can complement long-term goals, but the decision should match your passion and willingness to put in sustained work.`,
  },
  {
    question: "How to register for CFA Exams?",
    answer: (
      <div>
        <p className="mb-4">
          CFA exams run on a quarterly schedule each year—Level 1 is offered each quarter, Level 2 three times, and Level 3 twice.
        </p>
        <p className="mb-4">Registration is a simple two-step process.</p>
        <div className="mb-4">
          <p className="font-semibold mb-2">Step 1 — Register for your exam</p>
          <p>
            Sign up for your chosen CFA Level (Level 1, Level 2, or Level 3) through the official CFA Program portal using the{" "}
            <a 
              href="https://azprdb2c1.b2clogin.com/azprdb2c1.onmicrosoft.com/b2c_1a_customer_cfa_signup_signin_b2clogin/oauth2/v2.0/authorize?client_id=d8271d90-03f4-4a21-893c-27d846921885&redirect_uri=https%3A%2F%2Fcfaprogram.cfainstitute.org%2Fsignin-oidc&response_type=id_token&scope=openid%20profile%20offline_access%20d8271d90-03f4-4a21-893c-27d846921885&max_age=1800&response_mode=form_post&nonce=638643390754556755.MmViYjRkN2QtYmRkZS00OWY1LTkyNzctMDFmNzNlZDRlYTNjNTkwMjI0MDQtMTk1NC00M2QwLTk1ZjctODI0ODNhZGM1MTgx&state=CfDJ8M7Y4chUVbdLio-YEXuD_2NdgaLTtDAutTHLX9P3qBHZh44d2WcvFr0jhfCZmATKBoqDOwTYBXVb3_YZZZy4Hf5AjjLyHzZvT9t7xU79dfzpOX_l78E5cIqlg6a34G4YmDeNwQ7RO7LYykz8XfLK-dYDYlCwb9i1O8L63JR-D7-S3MTHQIAMUMWbdV7iOm_fdDU6L6JDQ4hvWGUqRV9RCPuVee9VgDppBtTNpKfYF2nTC28kvYWl0a5SrLJsDYAT5k5EAQ4ewI7x8bsWM44G9O4NWBNMjEDdsCetTC08y5fez8vykpWt9fgwyqXSebX1Zw&x-client-SKU=ID_NETSTANDARD2_0&x-client-ver=6.10.0.0" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-600 hover:underline"
            >
              link here
            </a>.
          </p>
        </div>
        <div>
          <p className="font-semibold mb-2">Step 2 — Schedule your appointment</p>
          <p>
            Once your registration and payment are complete, a &quot;Schedule your exam&quot; option appears in your CFA Program tile. This opens the Prometric scheduling tool, where you can choose from available test centers, dates, and times.
          </p>
        </div>
      </div>
    ),
  },
  {
    question: "What is the CFA Level 3 Results Timeline?",
    answer: (
      <div>
        <p>
          Expect your CFA exam results 5–8 weeks after your exam window closes. The CFA Institute will email you when your official results are ready. Your outcome will be &quot;pass&quot; or &quot;fail&quot;, along with topic-level performance and an overall scale score so you can compare your performance to the Minimum Passing Score. (Candidates who pass Level 3 do not receive detailed results.) - You can check your result using the{" "}
          <a 
            href="https://examresult.cfainstitute.org/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-blue-600 hover:underline"
          >
            link here
          </a>.
        </p>
      </div>
    ),
  },
];

