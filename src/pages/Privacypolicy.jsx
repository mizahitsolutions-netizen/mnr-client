import React from "react";
// import Navigation from "./Navigation";
// import Footer from "./Footer";

export default function PrivacyPolicy() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* <Navigation /> */}
      <main className="flex-grow max-w-5xl mx-auto px-6 py-20 text-gray-800">
        <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
          Privacy Policy
        </h1>
        <p className="text-center text-sm text-gray-500 mb-12">
          Effective Date: November 3, 2025
        </p>

        <section className="space-y-8">
          <p>
            At <strong>MNR Builders</strong>, we value your trust and are committed to
            protecting your personal information. This Privacy Policy explains how we
            collect, use, and safeguard your data when you visit our website or interact
            with our services.
          </p>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              1. Information We Collect
            </h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Personal Information:</strong> Name, phone number, email address,
                and message details when you fill out contact or inquiry forms.
              </li>
              <li>
                <strong>Usage Data:</strong> Browser type, IP address, device details,
                and pages visited to improve user experience.
              </li>
              <li>
                <strong>Cookies:</strong> Used to enhance browsing experience. You can
                disable cookies via your browser settings.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>To respond to your inquiries and service requests.</li>
              <li>To improve our website’s content, layout, and functionality.</li>
              <li>To send updates about projects and offers (only if you opt-in).</li>
              <li>For internal record-keeping and legal compliance.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              3. Information Sharing
            </h2>
            <p>
              We <strong>do not sell, rent, or trade</strong> your personal information.
              Your data may only be shared:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                With trusted service providers assisting us under confidentiality
                agreements.
              </li>
              <li>When required by law or to protect our legal rights.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              4. Data Security
            </h2>
            <p>
              We use industry-standard measures to protect your personal data from
              unauthorized access or misuse. However, please note that no online
              transmission is 100% secure.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              5. Your Rights
            </h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>Request a copy of your data we hold.</li>
              <li>Request correction or deletion of your information.</li>
              <li>Withdraw consent for communications at any time.</li>
            </ul>
            <p className="mt-2">
              To exercise your rights, contact us at{" "}
              <a
                href="mailto:info@mnrbuilders.com"
                className="text-orange-600 hover:underline"
              >
                info@mnrbuilders.com
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              6. Third-Party Links
            </h2>
            <p>
              Our website may include links to external sites. We are not responsible for
              the content or privacy practices of those sites. Please review their
              policies before sharing any personal information.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              7. Children’s Privacy
            </h2>
            <p>
              Our services are not directed toward individuals under 13 years of age, and
              we do not knowingly collect data from children.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              8. Updates to This Policy
            </h2>
            <p>
              MNR Builders may update this Privacy Policy periodically. Any updates will
              be reflected on this page with a revised “Effective Date.”
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">9. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or your personal data,
              please contact us:
            </p>
            <p className="mt-2">
              📧{" "}
              <a
                href="mailto:info@mnrbuilders.com"
                className="text-orange-600 hover:underline"
              >
                info@mnrbuilders.com
              </a>
              <br />
              📞 +91 9XXXX XXXXX
              <br />
              🏢 MNR Builders, Chennai, India
            </p>
          </div>
        </section>
      </main>
      {/* <Footer /> */}
    </div>
  );
}
