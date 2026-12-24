"use client";

let PoliciesPage = () => (
  <div className="mt-20 bg-black py-10 px-4">
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
      <header className="bg-primary py-6 px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white text-center">Yatiken Privacy Policy</h1>
      </header>
      <main className="p-8 space-y-8 text-gray-800">
        <section>
          <p>
            At Yatiken Software Solutions, we are committed to protecting the privacy and confidentiality of your
            personal information. This Privacy Policy outlines how we collect, use, and safeguard your data when you use
            our services in the IT industry.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">1. Information We Collect</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Personal Information:</strong>
              {
                " We may collect details like your name, email, contact information, and payment details when you use our services."
              }
            </li>
            <li>
              <strong>Usage Data:</strong>
              {
                " We collect information on how you interact with our website and services, such as IP addresses, browser type, pages visited, and time spent on our platforms."
              }
            </li>
            <li>
              <strong>Cookies:</strong>
              {
                " We use cookies and similar tracking technologies to enhance user experience, analyze trends, and personalize content and ads."
              }
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">2. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Providing Services:</strong>
              {
                " Your personal information helps us deliver services, process payments, and communicate with you about your requests."
              }
            </li>
            <li>
              <strong>Improving Services:</strong>
              {" We analyze usage data and feedback to improve our services and products."}
            </li>
            <li>
              <strong>Marketing:</strong>
              {" With your consent, we may send you promotional materials, updates, or offers related to our services."}
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">3. Information Sharing</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Legal Compliance:</strong>
              {
                " We may share your data when required by law, legal processes, or governmental requests, or to protect the rights and safety of Yatiken Software Solutions, our clients, or others."
              }
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">4. Data Security</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Security Measures:</strong>
              {
                " We implement appropriate technical and organizational measures to protect your data against unauthorized access, alteration, or destruction."
              }
            </li>
            <li>
              <strong>Data Retention:</strong>
              {
                " We retain your data as long as necessary for the purposes outlined in this policy, or as required by law."
              }
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">5. Your Rights</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Access and Correction:</strong>
              {
                " You can access, update, or correct your personal information, and request deletion subject to exceptions."
              }
            </li>
            <li>
              <strong>Opt-Out:</strong>
              {
                " You can opt out of marketing communications at any time by following unsubscribe instructions or contacting us directly."
              }
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">6. Children’s Privacy</h2>
          <p>
            Our services are not intended for individuals under the age of 18. We do not knowingly collect data from
            children under 18. If we discover such data, we will take steps to remove it.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">7. Updates to this Privacy Policy</h2>
          <p>
            We may update this Privacy Policy to reflect changes in our practices or legal requirements. We will notify
            you of material changes by posting the updated policy on our website or via other channels.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">8. Contact Us</h2>
          <p>
            For questions or concerns regarding this Privacy Policy or our data practices, please contact us at{" "}
            <a href="mailto:hr@yatiken.com" className="text-blue-600 underline">
              hr@yatiken.com
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">9. Information Verification</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Enhanced Verification Methods:</strong>
              {
                " We may use advanced verification methods like biometric authentication, voice recognition, or facial recognition for extra security."
              }
            </li>
            <li>
              <strong>Verification Through Trusted Sources:</strong>
              {
                " We may cross-reference your data with trusted sources, such as government databases or credit bureaus, to confirm its accuracy."
              }
            </li>
            <li>
              <strong>Real-Time Verification:</strong>
              {
                " For high-risk activities, we perform real-time verification to validate user data against authoritative databases."
              }
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">10. Data Integrity</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Data Cleansing and Standardization:</strong>
              {
                " We ensure data integrity by removing duplicates, correcting errors, and standardizing data fields before storage."
              }
            </li>
            <li>
              <strong>Data Quality Metrics:</strong>
              {" We use metrics to assess data integrity, measuring accuracy, completeness, and timeliness."}
            </li>
            <li>
              <strong>Automated Data Validation:</strong>
              {" Our systems use automated validation to flag anomalies and ensure real-time accuracy."}
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">11. Secure Transmission and Storage</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>End-to-end Encryption:</strong>
              {" We use end-to-end encryption to ensure data security during transmission."}
            </li>
            <li>
              <strong>Blockchain Technology:</strong>
              {
                " For certain applications, we leverage blockchain to guarantee data integrity and prevent manipulation."
              }
            </li>
            <li>
              <strong>Data Resilience Measures:</strong>
              {
                " We employ cryptographic techniques like checksums and digital signatures to safeguard against data tampering."
              }
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">12. Authentication Mechanisms</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Advanced Biometric Authentication:</strong>
              {
                " We explore advanced biometric methods like palm vein authentication and behavioral biometrics for enhanced security."
              }
            </li>
            <li>
              <strong>Continuous Authentication:</strong>
              {" We monitor user behaviour during sessions for ongoing authentication to detect unauthorized access."}
            </li>
            <li>
              <strong>AI-Powered Authentication:</strong>
              {
                " We use AI and machine learning to improve authentication accuracy based on user behaviour and device characteristics."
              }
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">13. Audit Trails and Logging</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Immutable Audit Logs:</strong>
              {
                " We generate secure, tamper-evident logs for all transactions and user interactions, ensuring data authenticity."
              }
            </li>
            <li>
              <strong>Chain of Custody Tracking:</strong>
              {" We implement tracking for sensitive data to maintain a verifiable record of access and modifications."}
            </li>
            <li>
              <strong>Forensic Analysis Capabilities:</strong>
              {
                " In case of a security breach, we conduct in-depth investigations and preserve evidence for legal or regulatory purposes."
              }
            </li>
          </ul>
        </section>
      </main>
    </div>
  </div>
);

export default PoliciesPage;
