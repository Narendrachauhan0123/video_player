import HeaderWithMarquee from "@components/nav-marque";
import Footer from "@components/footer";
import { getMarque } from "api/home";

export default async function TermsOfUsePage() {
  const marque = await getMarque();
  return (
    <div>
        <HeaderWithMarquee marque={marque} />
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Terms of Use</h1>
        
        <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">INTRODUCTION</h2>
            <p>
              These terms and conditions govern your use of this website; by using this website, you accept these terms and conditions in full. If you disagree with these terms and conditions or any part of these terms and conditions, you must not use this website. You must be at least 18 years of age to use this website. By using this website and by agreeing to these terms and conditions you warrant and represent that you are at least 18 years of age. This website uses cookies. By using this website and agreeing to these terms and conditions, you consent to our (www.ssei.co.in) use of cookies in accordance with the terms of www.ssei.co.in privacy policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">LICENSE TO USE WEBSITE</h2>
            <p>
              Unless otherwise stated, www.ssei.co.in and/or its licencors own the intellectual property rights in the website and material on the website. Subject to the license below, all these intellectual property rights are reserved. You may on successful purchase view, download for caching purposes only, and print pages from the website for your own personal use, subject to the restrictions set out below and elsewhere in these terms and conditions.
            </p>
            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">You must not:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Republish material from this website or obtained otherwise on account of purchase made from this website (including republication on another website);</li>
              <li>Sell, rent or sub-license material from the website or material obtained on account of purchase made from this website;</li>
              <li>Show in public any material from the website or procured on account of purchase made from this website;</li>
              <li>Reproduce, duplicate, copy or otherwise exploit material on this website or procured on account of purchase made from this website for a commercial purpose;</li>
              <li>Edit or otherwise modify any material on the website or procured on account of purchase made from this website; or</li>
              <li>Redistribute material from this website or procured on account of purchase made from this website, except for content specifically and expressly made available for redistribution.</li>
            </ul>
            <p className="mt-4">
              Where content is specifically made available for redistribution, it may only be redistributed amongst the intended audience.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">ACCEPTABLE USE</h2>
            <p>
              You must not use this website in any way that causes, or may cause, damage to the website or impairment of the availability or accessibility of the website; or in any way which is unlawful, illegal, fraudulent or harmful, or in connection with any unlawful, illegal, fraudulent or harmful purpose or activity. You must not use this website to copy, store, host, transmit, send, use, publish or distribute any material which consists of (or is linked to) any spyware, computer virus, Trojan horse, worm, keystroke logger, rootkit or other malicious computer software. You must not conduct any systematic or automated data collection activities (including without limitation scraping, data mining, data extraction and data harvesting) on or in relation to this website without M/s Sanjay Saraf Educational Institute Private Limited&apos;s express written consent. You must not use this website to transmit or send unsolicited commercial communications. You must not use this website for any purposes related to marketing without M/s Sanjay Saraf Educational Institute Private Limited&apos;s express written consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">RESTRICTED ACCESS</h2>
            <p>
              Access to certain areas of this website is restricted. M/s Sanjay Saraf Educational Institute Private Limited reserves the right to restrict access to areas of this website, or indeed this entire website, at M/s Sanjay Saraf Educational Institute Private Limited&apos;s discretion. If M/s Sanjay Saraf Educational Institute Private Limited provides you with a user ID and password to enable you to access restricted areas of this website or other content or services, you must ensure that the user ID and password are kept confidential. M/s Sanjay Saraf Educational Institute Private Limited may disable your user ID and password in www.ssei.co.in&apos;s sole discretion without notice or explanation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">USER CONTENT</h2>
            <p>
              In these terms and conditions, &quot;your user content&quot; means material (including without limitation text, images, audio material, video material and audio-visual material) that you submit to this website, for whatever purpose. You grant to M/s Sanjay Saraf Educational Institute Private Limited a worldwide, irrevocable, non-exclusive, royalty-free license to use, reproduce, adapt, publish, translate and distribute your user content in any existing or future media. You also grant to M/s Sanjay Saraf Educational Institute Private Limited the right to sub-license these rights, and the right to bring an action for infringement of these rights. Your user content must not be illegal or unlawful, must not infringe any third party&apos;s legal rights, and must not be capable of giving rise to legal action whether against you or M/s Sanjay Saraf Educational Institute Private Limited or a third party (in each case under any applicable law). You must not submit any user content to the website that is or has ever been the subject of any threatened or actual legal proceedings or other similar complaint. M/s Sanjay Saraf Educational Institute Private Limited reserves the right to edit or remove any material submitted to this website, or stored on M/s Sanjay Saraf Educational Institute Private Limited servers, or hosted or published upon this website. Notwithstanding M/s Sanjay Saraf Educational Institute Private Limited rights under these terms and conditions in relation to user content, M/s Sanjay Saraf Educational Institute Private Limited does not undertake to monitor the submission of such content to, or the publication of such content on, this website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">NO WARRANTIES</h2>
            <p>
              This website is provided &quot;as is&quot; without any representations or warranties, express or implied. M/s Sanjay Saraf Educational Institute Private Limited makes no representations or warranties in relation to this website or the information and materials provided on this website. Without prejudice to the generality of the foregoing paragraph, M/s Sanjay Saraf Educational Institute Private Limited does not warrant that: this website will be constantly available, or available at all; or the information on this website is complete, true, accurate or non-misleading. Nothing on this website constitutes, or is meant to constitute, advice of any kind. If you require advice in relation to any legal, financial or medical matter you should consult an appropriate professional.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">LIMITATIONS OF LIABILITY</h2>
            <p>
              M/s Sanjay Saraf Educational Institute Private Limited will not be liable to you (whether under the law of contact, the law of torts or otherwise) in relation to the contents of, or use of, or otherwise in connection with, this website: to the extent that the website is provided free-of-charge, for any direct loss; for any indirect, special or consequential loss; or for any business losses, loss of revenue, income, profits or anticipated savings, loss of contracts or business relationships, loss of reputation or goodwill, or loss or corruption of information or data. These limitations of liability apply even if M/s Sanjay Saraf Educational Institute Private Limited has been expressly advised of the potential loss.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">EXCEPTIONS</h2>
            <p>
              Nothing in this website disclaimer will exclude or limit any warranty implied by law that it would be unlawful to exclude or limit; and nothing in this website disclaimer will exclude or limit M/s Sanjay Saraf Educational Institute Private Limited liability in respect of any: death or personal injury caused by M/s Sanjay Saraf Educational Institute Private Limited negligence; fraud or fraudulent misrepresentation on the part of M/s Sanjay Saraf Educational Institute Private Limited; or matter which it would be illegal or unlawful for M/s Sanjay Saraf Educational Institute Private Limited to exclude or limit, or to attempt or purport to exclude or limit, its liability.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">REASONABLENESS</h2>
            <p>
              By using this website, you agree that the exclusions and limitations of liability set out in this website disclaimer are reasonable. If you do not think they are reasonable, you must not use this website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">OTHER PARTIES</h2>
            <p>
              You accept that, as a limited liability entity, M/s Sanjay Saraf Educational Institute Private Limited has an interest in limiting the personal liability of its officers and employees. You agree that you will not bring any claim personally against M/s Sanjay Saraf Educational Institute Private Limited officers or employees in respect of any losses you suffer in connection with the website. Without prejudice to the foregoing paragraph, you agree that the limitations of warranties and liability set out in this website disclaimer will protect M/s Sanjay Saraf Educational Institute Private Limited&apos;s officers, employees, agents, subsidiaries, successors, assigns and sub-contractors as well as M/s Sanjay Saraf Educational Institute Private Limited.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">UNENFORCEABLE PROVISIONS</h2>
            <p>
              If any provision of this website disclaimer is, or is found to be, unenforceable under applicable law, that will not affect the enforceability of the other provisions of this website disclaimer.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">INDEMNITY</h2>
            <p>
              You hereby indemnify M/s Sanjay Saraf Educational Institute Private Limited and undertake to keep M/s Sanjay Saraf Educational Institute Private Limited indemnified against any losses, damages, costs, liabilities and expenses (including without limitation legal expenses and any amounts paid by M/s Sanjay Saraf Educational Institute Private Limited to a third party in settlement of a claim or dispute on the advice of M/s Sanjay Saraf Educational Institute Private Limited legal advisers) incurred or suffered by M/s Sanjay Saraf Educational Institute Private Limited arising out of any breach by you of any provision of these terms and conditions, or arising out of any claim that you have breached any provision of these terms and conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">BREACHES OF THESE TERMS AND CONDITIONS</h2>
            <p>
              Without prejudice to M/s Sanjay Saraf Educational Institute Private Limited other rights under these terms and conditions, if you breach these terms and conditions in any way, M/s Sanjay Saraf Educational Institute Private Limited may take such action as M/s Sanjay Saraf Educational Institute Private Limited deems appropriate to deal with the breach, including suspending your access to the website, prohibiting you from accessing the website, blocking computers using your IP address from accessing the website, contacting your internet service provider to request that they block your access to the website and/or bringing court proceedings against you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">VARIATION</h2>
            <p>
              M/s Sanjay Saraf Educational Institute Private Limited may revise these terms and conditions from time-to-time. Revised terms and conditions will apply to the use of this website from the date of the publication of the revised terms and conditions on this website. Please check this page regularly to ensure you are familiar with the current version.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">ASSIGNMENT</h2>
            <p>
              M/s Sanjay Saraf Educational Institute Private Limited may transfer, sub-contract or otherwise deal with M/s Sanjay Saraf Educational Institute Private Limited&apos;s rights and/or obligations under these terms and conditions without notifying you or obtaining your consent. You may not transfer, sub-contract or otherwise deal with your rights and/or obligations under these terms and conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">SEVERABILITY</h2>
            <p>
              If a provision of these terms and conditions is determined by any court or other competent authority to be unlawful and/or unenforceable, the other provisions will continue in effect. If any unlawful and/or unenforceable provision would be lawful or enforceable if part of it were deleted, that part will be deemed to be deleted, and the rest of the provision will continue in effect.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">ENTIRE AGREEMENT</h2>
            <p>
              This Policy, together with the documents expressly referred to herein, constitutes the sole and entire agreement between you and the Company with respect to the Website and supersedes all prior and contemporaneous understandings, agreements, representations and warranties, both written and oral, with respect to the Website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">LAW AND JURISDICTION</h2>
            <p>
              These terms and conditions will be governed by and construed in accordance with the laws of India, and any disputes relating to these terms and conditions will be subject to the exclusive jurisdiction of the courts of Kolkata.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">OWNERSHIP DETAILS</h2>
            <p>
              www.ssei.co.in is the sole property of M/s Sanjay Saraf Educational Institute Private Limited. This website is controlled and operated by M/s Sanjay Saraf Educational Institute Private Limited. If you have any questions, please contact us via email at guddu@ssei.co.in
            </p>
          </section>
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
}

