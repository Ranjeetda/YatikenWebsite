"use client";

let TermsPage = () => (
  <div className="bg-black mt-20 py-10 text-black px-4">
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
      <header className="bg-primary py-6 px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white text-center">Terms and Conditions</h1>
      </header>
      <main className="p-8 space-y-8 text-gray-800">
        <section>
          <h2 className="text-2xl text-black font-semibold mb-3">Introduction</h2>
          <p>
            These Terms and Conditions govern the use of services provided by Yatiken Software Solutions in the IT
            industry. By accessing or using our services, you agree to comply with these terms. If you do not agree with
            any part of these terms, you may not access or use our services.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Services</h2>
          <p>
            We offer software development, consulting, maintenance, and support, tailored to the IT industry. Services
            are provided based on terms outlined in agreements with clients.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">User Responsibilities</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Clients must collaborate effectively, providing timely feedback and necessary clarifications.</li>
            <li>
              Clients are responsible for ensuring the accuracy, completeness, and legal permissibility of any data or
              materials provided.
            </li>
            <li>
              Clients indemnify Yatiken Software Solutions against claims arising from using unauthorized or infringing
              materials.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Intellectual Property</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>All software, code, documentation, and materials are protected by intellectual property laws.</li>
            <li>Clients may only use the software and materials for purposes specified in the agreement.</li>
            <li>Reproduction, distribution, or modification without prior written consent is prohibited.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Payment Terms</h2>
          <p>
            Payment terms will be specified in the agreement. Failure to make timely payments may result in suspension
            or termination of services.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Confidentiality</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Both parties agree to maintain the confidentiality of proprietary or sensitive information disclosed
              during the engagement.
            </li>
            <li>Confidential information includes trade secrets, business strategies, and project details.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Limitation of Liability</h2>
          <p>
            Yatiken Software Solutions will not be liable for loss of profits, revenue, or data, or any consequential,
            incidental, indirect, or special damages. Liability is limited to the total fees paid by the client for
            services rendered in the past twelve months.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Indemnification</h2>
          <p>
            Clients agree to indemnify and hold Yatiken Software Solutions harmless from any claims, damages, or losses
            arising from the use of our services or breach of these terms.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Termination</h2>
          <p>
            Yatiken Software Solutions reserves the right to suspend or terminate services if the client breaches any
            provision, fails to make timely payments, or disrupts service integrity. Upon termination, the client must
            return materials, documentation, or equipment and cease using services provided.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Governing Law</h2>
          <p>
            These Terms and Conditions will be governed by the laws of the Indian Constitution, without regard to its
            conflict of law principles.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Amendments</h2>
          <p>
            Yatiken Software Solutions may update or modify these Terms and Conditions to reflect changes in business
            practices, legal requirements, or industry standards. Clients will be notified of amendments, and continued
            use of services constitutes acceptance of updated terms.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Contact Information</h2>
          <p>
            For questions or concerns regarding these Terms and Conditions, contact{" "}
            <a href="mailto:hr@yatiken.com" className="text-blue-600 underline">
              hr@yatiken.com
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Non-Solicitation</h2>
          <p>
            During and for a period of [specify duration] after termination, the client agrees not to solicit or hire
            Yatiken Software Solutions' employees or contractors without prior written consent.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Dispute Resolution</h2>
          <p>
            If a dispute arises, both parties will attempt to resolve it amicably through good-faith negotiations. If
            informal resolution fails, binding arbitration will be conducted by a neutral arbitrator chosen according to
            [arbitration organization] rules. The costs of arbitration will be shared equally.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Feedback</h2>
          <p>
            Clients are encouraged to provide feedback, which will help improve services. Feedback does not obligate
            Yatiken Software Solutions to act on it but may be used to enhance products or services without
            compensation.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Third-Party Links</h2>
          <p>
            Yatiken Software Solutions does not endorse, control, or guarantee the content or services on third-party
            websites linked for convenience. Yatiken Software Solutions is not responsible for any damages caused by
            using or relying on third-party content.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Force Majeure</h2>
          <p>
            If force majeure events (e.g., acts of God, war, terrorism, labor disputes) prevent performance, we will
            notify you and take reasonable steps to mitigate the impact. We will suspend performance during the force
            majeure event and will not be liable for delays or failures to perform.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Severability</h2>
          <p>
            If any provision is found invalid, illegal, or unenforceable, the remaining provisions will remain in
            effect. Both parties agree to negotiate in good faith to replace unenforceable provisions.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Waiver</h2>
          <p>
            Failure to enforce any provision does not waive the right to enforce it or any other provision in the
            future. Waiving any breach will not waive subsequent breaches.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Entire Agreement</h2>
          <p>
            These Terms and Conditions constitute the entire agreement between the parties, superseding any prior
            agreements. Amendments must be in writing and signed by both parties to be valid.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Assignment</h2>
          <p>
            Clients may not assign or transfer any rights or obligations without prior written consent from Yatiken
            Software Solutions. Yatiken Software Solutions reserves the right to assign its rights and obligations to a
            third party, provided it does not adversely affect the client.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Survival</h2>
          <p>
            Provisions related to intellectual property, confidentiality, limitation of liability, and indemnification
            will survive the termination or expiration of the agreement.
          </p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Headings</h2>
          <p>Headings are for convenience only and do not affect the interpretation of any provision.</p>
        </section>
        <section>
          <h2 className="text-black text-2xl font-semibold mb-3">Dispute Resolution</h2>
          <p>
            In case of a breach, termination, enforcement, or interpretation issue, both parties agree to attempt
            good-faith negotiations. If informal resolution fails, a mutually agreed mediator will handle the mediation
            process. If mediation fails, arbitration will resolve the dispute, and the arbitrator’s decision will be
            final and binding.
          </p>
        </section>
      </main>
    </div>
  </div>
);

export default TermsPage;
