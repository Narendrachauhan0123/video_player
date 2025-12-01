import HeaderWithMarquee from "@components/nav-marque";
import Footer from "@components/footer";
import { getMarque } from "api/home";

export default async function PrivacyPolicyPage() {
  const marque = await getMarque();
  return (
    <div>
      <HeaderWithMarquee marque={marque} />
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
            <div className="mb-6">
              <p className="font-semibold">Effective Date: September 13, 2025</p>
              <p className="mt-2">
                <strong>Applies To:</strong> ssei.co.in, sseimarkets.com, and all digital/online platforms owned by M/s 
                Sanjay Saraf Educational Institute Private Limited (&quot;SSEI&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;).
              </p>
            </div>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Introduction</h2>
              <p>
                At SSEI, we respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, store, share, and protect your information when you interact with our websites, mobile applications, services, and offline channels. By accessing or using our services, you agree to the practices described here.
              </p>
              <p className="mt-4">We comply with applicable privacy laws, including:</p>
              <ul className="list-disc pl-6 mt-2">
                <li>Indian Information Technology Act, 2000 and amendments.</li>
                <li>General Data Protection Regulation (GDPR – EU/UK).</li>
                <li>California Consumer Privacy Act (CCPA – USA).</li>
                <li>Google Play / Apple App Store data handling requirements.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">a. Contact Information</h3>
              <p>Name, phone number, email address, postal address, IP address.</p>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">b. Payment & Billing Information</h3>
              <p>
                Billing name, billing address, payment method.
              </p>
              <p className="mt-2">
                <strong>Note:</strong> We never store credit/debit card numbers or CVV. All payments are securely processed by PCI-DSS compliant payment partners.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">c. Account & Profile Information</h3>
              <p>Login credentials, profile details, course enrollment records.</p>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">d. Content You Provide</h3>
              <p>Information you post on our forums, blogs, social media handles, or feedback forms.</p>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">e. Demographic & Academic Information</h3>
              <p>Age, gender, educational background, course interests, survey responses (where voluntarily provided).</p>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">f. Technical, Device & Log Information</h3>
              <ul className="list-disc pl-6 mt-2">
                <li>We automatically collect certain data when you access our services, including your IP address, browser type, operating system, device identifiers, mobile network information, and app version.</li>
                <li>We log your interactions with our services, including time of access, pages viewed, search queries, features used, referring websites, and crash/error reports.</li>
                <li>If you enable location services, we may collect either precise (GPS-based) or approximate (IP-based) location data. You can disable location tracking at any time in your device/browser settings.</li>
                <li>Depending on your use of our apps, we may request permissions such as camera, microphone, photo gallery, location, or push notifications. Each permission will be requested before activation and may be revoked anytime in your device settings.</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">g. Third-Party Data</h3>
              <p>Information obtained through integrations (e.g., Google/Facebook login, social media plugins, payment gateways).</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. How We Collect Information</h2>
              <ul className="list-disc pl-6 mt-2">
                <li><strong>Directly from you:</strong> when you register, subscribe, purchase, or contact us.</li>
                <li><strong>Automatically:</strong> via cookies, pixels, log files, and analytics tools (Google Analytics, Meta Pixel, etc.).</li>
                <li><strong>From third parties:</strong> payment processors, social media platforms, and marketing affiliates.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Use of Your Information</h2>
              <p>We use your information for:</p>
              <ol className="list-decimal pl-6 mt-2">
                <li><strong>Service Delivery</strong> – process payments, deliver products, manage courses, and verify identity.</li>
                <li><strong>Customer Support</strong> – respond to queries, complaints, and requests.</li>
                <li><strong>Personalization</strong> – recommend courses, tailor content, and improve your learning experience.</li>
                <li><strong>Marketing & Promotions</strong> – send offers, newsletters, updates (with opt-out options).</li>
                <li><strong>Research & Analytics</strong> – improve site/app performance and user experience.</li>
                <li><strong>Security & Fraud Prevention</strong> – detect suspicious activity, protect accounts.</li>
                <li><strong>Legal Compliance</strong> – fulfill regulatory obligations, respond to lawful requests.</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Sharing of Information</h2>
              <p>We may share your personal data with:</p>
              <ul className="list-disc pl-6 mt-2">
                <li><strong>Service providers</strong> (payment gateways, cloud hosting, SMS/email vendors, analytics providers).</li>
                <li><strong>Business partners</strong> (where you consent to collaborations or joint events).</li>
                <li><strong>Legal authorities</strong> (to comply with law, court orders, and fraud investigations).</li>
                <li><strong>Successors in business</strong> (mergers, acquisitions, and restructuring).</li>
              </ul>
              <p className="mt-4 font-semibold">We never sell your personal data to third parties.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Cookies & Tracking Technologies</h2>
              
              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">What are Cookies?</h3>
              <p>Cookies are small text files stored on your device. They help us recognize returning users and improve services.</p>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Types of Cookies We Use</h3>
              <ul className="list-disc pl-6 mt-2">
                <li><strong>Strictly Necessary Cookies</strong> – essential for login, checkout, and security.</li>
                <li><strong>Performance & Analytics Cookies</strong> – track usage patterns (Google Analytics, Hotjar).</li>
                <li><strong>Functional Cookies</strong> – remember preferences (language, region, login state).</li>
                <li><strong>Advertising Cookies</strong> – personalize ads (Google Ads, Facebook Ads, LinkedIn Ads).</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Managing Cookies</h3>
              <ul className="list-disc pl-6 mt-2">
                <li>You can accept/reject cookies via our cookie banner.</li>
                <li>Browser settings allow you to block or delete cookies.</li>
                <li>Disabling cookies may impact functionality.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Your Rights</h2>
              <p>Depending on your location, you may exercise the following rights:</p>
              <ul className="list-disc pl-6 mt-2">
                <li><strong>Access:</strong> Request a copy of your data.</li>
                <li><strong>Correction:</strong> Fix inaccurate or incomplete data.</li>
                <li><strong>Deletion:</strong> Request deletion (&quot;Right to be Forgotten&quot;), subject to retention laws.</li>
                <li><strong>Data Portability:</strong> Receive your data in a machine-readable format.</li>
                <li><strong>Consent Withdrawal:</strong> Opt out of marketing, cookies, or processing activities.</li>
                <li><strong>Do Not Sell/Share My Info (CCPA):</strong> California residents may opt out of data sales.</li>
              </ul>
              <p className="mt-4">To exercise these rights, email us at <a href="mailto:tech@ssei.co.in" className="text-blue-600 hover:underline">tech@ssei.co.in</a>.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">8. Data Retention & Security</h2>
              <ul className="list-disc pl-6 mt-2">
                <li>We retain your personal data only as long as necessary for the purposes stated.</li>
                <li>We use encryption (SSL), firewalls, secure servers, and role-based access to protect your data.</li>
                <li>In the event of a data breach, we will notify affected users and regulators as required by law.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">9. International Data Transfers</h2>
              <p>
                We may transfer data outside your country (e.g., to the USA, EU, Singapore). Such transfers are protected under legal safeguards (Standard Contractual Clauses, adequacy decisions).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">10. Data Processing Addendum (DPA)</h2>
              <p>When acting as a Data Processor on behalf of users:</p>
              <ul className="list-disc pl-6 mt-2">
                <li>We only process data for purposes stated in this policy.</li>
                <li>We engage sub-processors (cloud storage, payment providers) under strict agreements.</li>
                <li>We ensure confidentiality and restrict access to authorized personnel only.</li>
                <li>We will notify you in case of a data breach.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">11. Third-Party Links</h2>
              <p>
                Our website/apps may contain links to external sites. We are not responsible for their privacy practices. Review their policies before using.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">12. Email & Marketing Preferences</h2>
              <ul className="list-disc pl-6 mt-2">
                <li>To opt out of marketing emails, email <a href="mailto:info@ssei.co.in" className="text-blue-600 hover:underline">info@ssei.co.in</a> or click &quot;unsubscribe&quot;.</li>
                <li>Transactional messages (order confirmations, receipts, account notices) will still be sent.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">13. Grievance Officer & Contact</h2>
              <p>In accordance with the IT Act 2000 & Rules:</p>
              <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                <p className="font-semibold">Grievance Officer</p>
                <p className="mt-2">Mr. Sudhir Singh</p>
                <p>M/s Sanjay Saraf Educational Institute Pvt. Ltd.</p>
                <p>6A, Elgin Rd, near Bhowanipore, Sreepally,</p>
                <p>Bhowanipore, Kolkata, West Bengal 700020, India</p>
                <p className="mt-2">Phone: +91 9830010946</p>
                <p>For privacy-specific issues: <a href="mailto:tech@ssei.co.in" className="text-blue-600 hover:underline">tech@ssei.co.in</a></p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">14. Updates to This Policy</h2>
              <p>
                We may update this Privacy Policy periodically. Changes will be posted on this page with a new &quot;Effective Date&quot;. Continued use of our services after updates means you accept the revised terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">15. Jurisdiction</h2>
              <p>
                Any disputes arising out of this Privacy Policy are subject to the laws of India, with exclusive jurisdiction of the courts at Kolkata, West Bengal.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

