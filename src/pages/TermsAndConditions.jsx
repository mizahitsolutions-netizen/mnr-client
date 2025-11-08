import React from "react";


export default function TermsAndConditions() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* <Navigation /> */}
      <main className="flex-grow max-w-5xl mx-auto px-6 py-20 text-gray-800">
        <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
          Terms & Conditions
        </h1>
        <p className="text-center text-sm text-gray-500 mb-12">
          Effective Date: November 3, 2025
        </p>

        <section className="space-y-8">
          <p>
            Welcome to <strong>MNR Builders</strong>. By accessing or using our website,
            you agree to comply with and be bound by the following Terms and Conditions.
            Please read them carefully before using our site or services.
          </p>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing this website, you confirm that you have read, understood, and
              agree to be bound by these Terms. If you do not agree, please discontinue
              using the site immediately.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              2. Use of Website
            </h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                You agree to use this website for lawful purposes only and in a way that
                does not infringe the rights of others.
              </li>
              <li>
                Unauthorized use or attempts to disrupt website functionality may lead to
                restricted access or legal action.
              </li>
              <li>
                You may not reproduce, duplicate, copy, or resell any part of this website
                without written permission from MNR Builders.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              3. Intellectual Property Rights
            </h2>
            <p>
              All content, including text, graphics, images, logos, and designs on this
              website, is the property of <strong>MNR Builders</strong> unless otherwise
              stated. You may not use any content for commercial purposes without prior
              written consent.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              4. Accuracy of Information
            </h2>
            <p>
              While we strive to keep all information on this website accurate and
              up-to-date, <strong>MNR Builders</strong> makes no warranties or
              representations regarding the completeness, accuracy, or reliability of any
              content. We reserve the right to make updates or corrections at any time.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              5. Third-Party Links
            </h2>
            <p>
              Our website may contain links to external websites. MNR Builders is not
              responsible for the content, privacy policies, or practices of any
              third-party sites. Visiting such links is at your own risk.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              6. Limitation of Liability
            </h2>
            <p>
              MNR Builders shall not be held liable for any direct, indirect, incidental,
              or consequential damages resulting from the use or inability to use our
              website or services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              7. Indemnification
            </h2>
            <p>
              You agree to indemnify and hold harmless MNR Builders, its employees, and
              affiliates from any claims, losses, or damages resulting from your use of
              this website or violation of these Terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              8. Privacy Policy
            </h2>
            <p>
              Your use of this website is also governed by our{" "}
              <a
                href="/privacy-policy"
                className="text-orange-600 hover:underline"
              >
                Privacy Policy
              </a>
              , which outlines how we collect and handle your personal data.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              9. Changes to These Terms
            </h2>
            <p>
              MNR Builders reserves the right to modify or update these Terms and
              Conditions at any time without prior notice. The revised version will be
              effective once published on this page.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">
              10. Governing Law
            </h2>
            <p>
              These Terms shall be governed by and interpreted in accordance with the laws
              of India. Any disputes will be subject to the exclusive jurisdiction of the
              courts in Chennai, Tamil Nadu.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">11. Contact Us</h2>
            <p>
              For any questions or concerns regarding these Terms, please contact us at:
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
