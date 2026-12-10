"use client";

import Image from "next/image";

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-[#060709]">
          Privacy Policy
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Last updated: September 6, 2026
        </p>
      </div>

      {/* Introduction */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          1. Introduction
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          Welcome to our guard rental platform. We provide a service that allows
          clients to find, book, and communicate with professional security
          guards, while allowing guards to create profiles and provide their
          services to clients.
        </p>

        <p className="text-sm leading-7 text-gray-700">
          We respect your privacy and are committed to protecting the personal
          information you provide when using our platform. This Privacy Policy
          explains what information we collect, how we use it, how we share it,
          and the choices available to you.
        </p>
      </section>

      {/* Information We Collect */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">
          2. Information We Collect
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          Depending on how you use our platform, we may collect the following
          types of information:
        </p>

        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-[#060709]">Account Information</h3>

            <p className="text-sm leading-7 text-gray-700 mt-1">
              This may include your name, email address, phone number, profile
              information, password, account type, and other information
              provided when creating or updating your account.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#060709]">Guard Information</h3>

            <p className="text-sm leading-7 text-gray-700 mt-1">
              Guards may provide additional information such as professional
              experience, skills, qualifications, availability, profile
              photographs, service categories, location, and other information
              required to provide guard services through the platform.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#060709]">Client Information</h3>

            <p className="text-sm leading-7 text-gray-700 mt-1">
              Clients may provide information such as their name, contact
              details, booking requirements, service location, preferred
              schedule, and other information necessary to request or manage
              guard services.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#060709]">Booking Information</h3>

            <p className="text-sm leading-7 text-gray-700 mt-1">
              We may collect information about bookings, including the guard
              selected, service type, booking dates and times, service location,
              booking status, and related communications.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#060709]">Payment Information</h3>

            <p className="text-sm leading-7 text-gray-700 mt-1">
              When you make a payment through the platform, payment information
              may be processed by our payment service providers. We may receive
              transaction details such as payment status, transaction reference,
              and amount. We do not necessarily store complete payment card
              information on our own systems.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#060709]">Communications</h3>

            <p className="text-sm leading-7 text-gray-700 mt-1">
              We may collect messages and other communications sent through the
              platform between clients, guards, and our support team. This
              information may be used to provide the service, resolve disputes,
              investigate reports, and maintain platform safety.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#060709]">
              Device and Usage Information
            </h3>

            <p className="text-sm leading-7 text-gray-700 mt-1">
              We may collect technical information such as IP address, browser
              type, device information, operating system, pages viewed, and
              interaction with our platform.
            </p>
          </div>
        </div>
      </section>

      {/* How We Use Information */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          3. How We Use Your Information
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          We use the information we collect to operate, maintain, and improve
          our platform. This may include:
        </p>

        <ul className="list-disc pl-6 space-y-2 text-sm leading-6 text-gray-700">
          <li>Creating and managing user accounts.</li>
          <li>Connecting clients with available guards.</li>
          <li>Processing and managing bookings.</li>
          <li>Processing payments and related transactions.</li>
          <li>Facilitating communication between clients and guards.</li>
          <li>Verifying guard profiles and qualifications when applicable.</li>
          <li>Providing customer support.</li>
          <li>Preventing fraud, abuse, and unauthorized activity.</li>
          <li>Investigating complaints, reports, and disputes.</li>
          <li>Improving the functionality and security of our platform.</li>
          <li>Sending important service-related notifications.</li>
          <li>Complying with applicable laws and legal requirements.</li>
        </ul>
      </section>

      {/* Sharing Information */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          4. How We Share Information
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          We do not sell your personal information. We may share information
          when necessary to provide and protect our services.
        </p>

        <ul className="list-disc pl-6 space-y-2 text-sm leading-6 text-gray-700">
          <li>
            <strong>Between clients and guards:</strong> Certain profile and
            booking information may be shared so that a guard can provide
            services and a client can manage their booking.
          </li>

          <li>
            <strong>Service providers:</strong> We may share information with
            trusted third-party providers that help us operate our platform,
            such as payment processors, hosting providers, communication
            services, analytics providers, and security services.
          </li>

          <li>
            <strong>Legal requirements:</strong> We may disclose information
            when required by law, court order, government request, or when
            necessary to protect our rights, users, or the safety of others.
          </li>

          <li>
            <strong>Safety and fraud prevention:</strong> Information may be
            reviewed or shared when reasonably necessary to investigate fraud,
            abuse, suspicious activity, or safety-related incidents.
          </li>
        </ul>
      </section>

      {/* Location */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          5. Location Information
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          Some features of our platform may require location information,
          particularly when clients request guard services at a specific
          location or when guards provide services in particular areas.
        </p>

        <p className="text-sm leading-7 text-gray-700">
          Location information may be used to match clients with suitable
          guards, determine service availability, improve platform
          functionality, and support safety-related features.
        </p>
      </section>

      {/* Guard Profile */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          6. Guard Profiles and Public Information
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          Guards may create profiles containing information intended to help
          clients evaluate and select their services. Depending on the
          platform's features, this information may include name, profile
          photograph, experience, skills, qualifications, service categories,
          availability, ratings, and general service area.
        </p>

        <p className="text-sm leading-7 text-gray-700">
          Guards should avoid publishing sensitive personal information that is
          not necessary for providing their services.
        </p>
      </section>

      {/* Data Security */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          7. Data Security
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          We use reasonable technical and organizational measures to protect
          personal information against unauthorized access, loss, misuse,
          alteration, or disclosure.
        </p>

        <p className="text-sm leading-7 text-gray-700">
          However, no internet-based service can guarantee complete security.
          You are responsible for keeping your account credentials confidential
          and should notify us if you believe your account has been compromised.
        </p>
      </section>

      {/* Data Retention */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          8. Data Retention
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          We retain personal information for as long as reasonably necessary to
          provide our services, maintain business and transaction records,
          resolve disputes, prevent fraud, comply with legal obligations, and
          enforce our agreements.
        </p>
      </section>

      {/* User Rights */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          9. Your Privacy Choices
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          Depending on applicable law, you may have rights regarding your
          personal information, including the ability to:
        </p>

        <ul className="list-disc pl-6 space-y-2 text-sm leading-6 text-gray-700">
          <li>Access personal information associated with your account.</li>
          <li>Request correction of inaccurate information.</li>
          <li>Request deletion of certain personal information.</li>
          <li>Update your account and profile information.</li>
          <li>Manage certain communication preferences.</li>
          <li>Withdraw consent where processing is based on consent.</li>
        </ul>
      </section>

      {/* Managing / Deleting Your Account (screenshots) */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">
          10. Managing or Deleting Your Account
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          You can manage your account or request deletion at any time directly
          from the app. Go to your <strong>Profile</strong>, open{" "}
          <strong>Instellingen (Settings)</strong>, and select{" "}
          <strong>Account verwijderen (Delete account)</strong>.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col items-center space-y-2">
            <div className="relative w-full max-w-[280px] aspect-[9/19.5] rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
              <Image
                src="/account.png"
                alt="Profile screen with Settings option"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 280px"
              />
            </div>
            <p className="text-xs text-gray-500">
              Step 1: Open Settings from your Profile
            </p>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="relative w-full max-w-[280px] aspect-[9/19.5] rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
              <Image
                src="/accountDelete.png"
                alt="Settings screen with Delete account option"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 280px"
              />
            </div>
            <p className="text-xs text-gray-500">
              Step 2: Tap "Account verwijderen"
            </p>
          </div>
        </div>
      </section>
      {/* Cookies */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          11. Cookies and Similar Technologies
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          We may use cookies and similar technologies to keep you signed in,
          remember preferences, understand how our platform is used, improve
          performance, and maintain security.
        </p>
      </section>

      {/* Children */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          12. Children's Privacy
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          Our platform is not intended for children who are not legally
          permitted to use our services. We do not knowingly collect personal
          information from children in violation of applicable laws.
        </p>
      </section>

      {/* Third Party Services */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          13. Third-Party Services
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          Our platform may integrate with third-party services, including
          payment providers, authentication providers, maps, communication
          services, analytics tools, or other technologies. These third parties
          may process information according to their own privacy policies.
        </p>
      </section>

      {/* Changes */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#060709]">
          14. Changes to This Privacy Policy
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          We may update this Privacy Policy from time to time to reflect changes
          to our services, technology, or legal requirements. When we make
          changes, we will update the "Last updated" date at the top of this
          page.
        </p>
      </section>

      {/* Contact */}
      <section className="space-y-3 pb-8">
        <h2 className="text-xl font-extrabold text-[#060709]">
          15. Contact Us
        </h2>

        <p className="text-sm leading-7 text-gray-700">
          If you have questions about this Privacy Policy, your personal
          information, or how we handle your data, please contact our support
          team through the platform.
        </p>
      </section>
    </div>
  );
}
