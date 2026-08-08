<template>
  <div class="bg-white dark:bg-neutral-900">
    <div class="px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-justify">
        <p
          class="text-3xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Privacy Policy
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          Effective Date: August 8, 2026
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          This Privacy Policy describes how Beaver collects, uses, and protects
          your information when you use Beaver Notes (desktop and mobile
          applications), Beaver Sync (cloud synchronization service), and our
          website.
        </p>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Data Controller
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          The data controller responsible for your personal data is Beaver.
          Questions about this policy can be sent to
          <a
            class="text-amber-500"
            href="mailto:danielerolli@proton.me"
            >danielerolli@proton.me</a
          >.
        </p>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Information We Collect
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          <b>Desktop App (Beaver Notes):</b> When used locally without an
          account, Beaver Notes does not collect any personal data. All notes,
          media, and related data are stored locally on your device. The app
          does not include analytics, trackers, or data transmission to our
          servers.
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          <b>Beaver Sync (Cloud Service):</b> When you create a Beaver Sync
          account, we collect:
        </p>

        <ul
          class="text-base text-gray-800 dark:text-white py-2 list-disc list-inside"
        >
          <li>
            Email address (stored encrypted using ML-KEM-768 post-quantum
            encryption)
          </li>
          <li>Username (optional)</li>
          <li>Password hash (bcrypt, never stored in plaintext)</li>
          <li>IP address subnet (truncated to /24, last octet removed)</li>
          <li>
            Device label and fingerprint hash (for session management)
          </li>
          <li>
            Payment information (processed by Stripe; we never see your full
            card number)
          </li>
          <li>
            Subscription status and transaction IDs (Apple/Google in-app
            purchases)
          </li>
        </ul>

        <p class="text-base text-gray-800 dark:text-white py-4">
          <b
            >Note content synced through Beaver Sync is end-to-end encrypted.
            We cannot read your notes.</b
          >
          All encryption and decryption happens on your device. The server
          stores only encrypted blobs.
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          <b>Website:</b> Our website uses Umami Analytics, which does not use
          cookies and collects only anonymized aggregate data (page views,
          visit duration). No personally identifiable information is collected
          through website analytics.
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          <b>Translation Platform:</b> We operate a self-hosted Traduora
          instance for managing app translations. When you create an account,
          we process your email address and authentication credentials. This
          platform is intended for contributors and collaborators.
        </p>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          How We Use Your Information
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          We process personal data only where we have a lawful basis to do
          so:
        </p>

        <ul
          class="text-base text-gray-800 dark:text-white py-2 list-disc list-inside"
        >
          <li>
            Account management and sync service: contractual necessity (GDPR
            Art. 6(1)(b))
          </li>
          <li>
            Payment processing: contractual necessity (GDPR Art. 6(1)(b))
          </li>
          <li>
            Security logging and fraud prevention: legitimate interest (GDPR
            Art. 6(1)(f))
          </li>
          <li>
            Transactional emails (account verification, password resets):
            contractual necessity (GDPR Art. 6(1)(b))
          </li>
        </ul>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Encryption and Security
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          We use the following technical measures to protect your data:
        </p>

        <ul
          class="text-base text-gray-800 dark:text-white py-2 list-disc list-inside"
        >
          <li>
            End-to-end encryption using AES-256-GCM and
            XChaCha20-Poly1305
          </li>
          <li>
            Post-quantum ML-KEM-768 encryption for server-side metadata
          </li>
          <li>Argon2id key derivation for encryption keys</li>
          <li>
            Zero-knowledge architecture. Our servers never see plaintext
            note content.
          </li>
          <li>WebAuthn/FIDO2 passkey authentication</li>
          <li>
            HMAC-hashed session tokens (never stored in plaintext)
          </li>
          <li>
            Email addresses stored as HMAC hashes and ML-KEM encrypted
            blobs
          </li>
          <li>
            IP addresses truncated to subnet (/24) for privacy
          </li>
        </ul>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Data Retention
        </p>

        <ul
          class="text-base text-gray-800 dark:text-white py-2 list-disc list-inside"
        >
          <li>
            Account data is retained while your account is active and deleted
            within 30 days of a deletion request.
          </li>
          <li>
            Sync data on the Basic plan: version history retained for 30
            days.
          </li>
          <li>
            Sync data on Pro, Team, and Enterprise plans: unlimited version
            history.
          </li>
          <li>
            Session tokens: 24-hour TTL, maximum 30-day age.
          </li>
          <li>
            Audit logs (Enterprise only): retained for 1 year.
          </li>
          <li>
            Local app data: stored on your device until you delete it.
          </li>
        </ul>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Sub-processors
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          We use the following third-party services to operate Beaver Sync.
          Each sub-processor handles data on our behalf:
        </p>

        <div class="overflow-x-auto py-4">
          <table
            class="min-w-full text-base text-gray-800 dark:text-white border border-gray-300 dark:border-gray-700"
          >
            <thead>
              <tr class="bg-gray-100 dark:bg-neutral-800">
                <th
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left"
                >
                  Service
                </th>
                <th
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left"
                >
                  Purpose
                </th>
                <th
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left"
                >
                  Data Shared
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  <a
                    class="text-amber-500"
                    href="https://www.cloudflare.com/privacypolicy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    >Cloudflare R2</a
                  >
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  Object storage
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  Encrypted note blobs (E2E encrypted)
                </td>
              </tr>
              <tr>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  <a
                    class="text-amber-500"
                    href="https://stripe.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    >Stripe</a
                  >
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  Payment processing
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  Customer ID, subscription ID, transaction metadata
                </td>
              </tr>
              <tr>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  <a
                    class="text-amber-500"
                    href="https://resend.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    >Resend</a
                  >
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  Transactional email
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  Email address (via encrypted alias), email content
                </td>
              </tr>
              <tr>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  <a
                    class="text-amber-500"
                    href="https://glitchtip.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    >GlitchTip</a
                  >
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  Error monitoring
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  Error events (PII automatically stripped)
                </td>
              </tr>
              <tr>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  <a
                    class="text-amber-500"
                    href="https://www.apple.com/legal/privacy/en-ww/"
                    target="_blank"
                    rel="noopener noreferrer"
                    >Apple App Store</a
                  >
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  In-app purchases (iOS)
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  Transaction ID, subscription status
                </td>
              </tr>
              <tr>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  <a
                    class="text-amber-500"
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    >Google Play</a
                  >
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  In-app purchases (Android)
                </td>
                <td
                  class="border border-gray-300 dark:border-gray-700 px-4 py-2"
                >
                  Purchase token, subscription status
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          International Data Transfers
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          Some of our sub-processors (Cloudflare, Stripe) may process data in
          jurisdictions outside the European Economic Area (EEA). Where this
          occurs, we rely on Standard Contractual Clauses (SCCs) approved by
          the European Commission. Your end-to-end encrypted note content
          stays protected regardless of where it is stored.
        </p>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Your Rights
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          Under the GDPR and other applicable data protection laws, you have
          the following rights:
        </p>

        <ul
          class="text-base text-gray-800 dark:text-white py-2 list-disc list-inside"
        >
          <li>
            Right of Access (Art. 15): request a copy of the personal data we
            hold about you
          </li>
          <li>
            Right to Rectification (Art. 16): request correction of inaccurate
            personal data
          </li>
          <li>
            Right to Erasure (Art. 17): request deletion of your personal data
          </li>
          <li>
            Right to Data Portability (Art. 20): export your data in a
            structured, machine-readable format
          </li>
          <li>
            Right to Object (Art. 21): object to processing based on
            legitimate interests
          </li>
          <li>
            Right to Restrict Processing (Art. 18): request restriction of
            processing in certain circumstances
          </li>
          <li>
            Right to Lodge a Complaint (Art. 77): file a complaint with your
            local supervisory authority
          </li>
        </ul>

        <p class="text-base text-gray-800 dark:text-white py-4">
          You can exercise most of these rights directly through your Beaver
          Sync account settings. For account deletion, use the account settings
          page. For other requests, contact us at
          <a
            class="text-amber-500"
            href="mailto:danielerolli@proton.me"
            >danielerolli@proton.me</a
          >. We will respond within 30 days.
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          <b>Desktop app users:</b> Your data is stored locally on your device
          and we have no access to it. You can delete your data at any time by
          removing the app and its data from your device.
        </p>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Data Breach Notification
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          If a personal data breach occurs, we will notify the relevant
          supervisory authority within 72 hours and affected users without
          undue delay where the breach is likely to result in a high risk to
          your rights and freedoms (GDPR Arts. 33-34).
        </p>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Children's Privacy
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          Beaver Notes is not intended for children under the age of 13. We do
          not knowingly collect personal information from children. If such
          information is identified, it will be deleted promptly.
        </p>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Cookies
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          Beaver Sync uses a single strictly necessary session cookie
          (<code>bsession</code>) for authentication. This cookie is
          HttpOnly (not accessible via JavaScript), Secure (transmitted only
          over HTTPS in production), and SameSite=Strict (not sent with
          cross-site requests).
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          No tracking cookies, advertising cookies, or analytics cookies are
          used.
        </p>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Changes to This Policy
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          We may update this Privacy Policy to reflect changes in our
          practices or legal requirements. Updates will be published on our
          website with a revised effective date. Material changes will be
          communicated via email or in-app notification.
        </p>

        <p
          class="text-xl font-bold text-gray-800 dark:text-white"
          style="font-family: 'Arimo', sans-serif"
        >
          Contact
        </p>

        <p class="text-base text-gray-800 dark:text-white py-4">
          For questions or requests regarding this Privacy Policy, contact us
          at
          <a
            class="text-amber-500"
            href="mailto:danielerolli@proton.me"
            >danielerolli@proton.me</a
          >.
        </p>
      </div>
    </div>
  </div>
</template>
