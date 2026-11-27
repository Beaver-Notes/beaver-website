<template>
    <div class="bg-bg">
        <section class="wrap py-16 sm:py-24">
            <div class="mx-auto max-w-3xl">
                <p class="text-sm font-medium text-brand-ink">Legal</p>
                <h1 class="h2 mt-3">Privacy Policy</h1>
                <p class="mt-4 text-sm text-muted">Effective date: August 8, 2026</p>

                <div class="mt-10 space-y-10 text-[15px] leading-relaxed text-muted">
                    <section class="space-y-4">
                        <p>
                            This Privacy Policy describes how Beaver collects, uses, and protects your
                            information when you use Beaver Notes (desktop and mobile applications),
                            Beaver Sync (cloud synchronization service), and our website.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Data controller</h2>
                        <p>
                            The data controller responsible for your personal data is Beaver. Questions
                            about this policy can be sent to
                            <a class="text-brand-ink underline underline-offset-4" href="mailto:danielerolli@proton.me">danielerolli@proton.me</a>.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Information we collect</h2>
                        <p>
                            <span class="font-medium text-ink">Desktop app (Beaver Notes):</span> When used locally
                            without an account, Beaver Notes does not collect any personal data. All notes, media,
                            and related data are stored locally on your device. The app does not include analytics,
                            trackers, or data transmission to our servers.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Beaver Sync (cloud service):</span> When you create a
                            Beaver Sync account, we collect:
                        </p>
                        <ul class="list-disc space-y-2 pl-5">
                            <li>Email address (stored encrypted using ML-KEM-768 post-quantum encryption)</li>
                            <li>Username (optional)</li>
                            <li>Password hash (bcrypt, never stored in plaintext)</li>
                            <li>IP address subnet (truncated to /24, last octet removed)</li>
                            <li>Device label and fingerprint hash (for session management)</li>
                            <li>Payment information (processed by Stripe; we never see your full card number)</li>
                            <li>Subscription status and transaction IDs (Apple/Google in-app purchases)</li>
                        </ul>
                        <p class="font-medium text-ink">
                            Note content synced through Beaver Sync is end-to-end encrypted. We cannot read your notes.
                        </p>
                        <p>
                            All encryption and decryption happens on your device. The server stores only encrypted blobs.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Website:</span> Our website uses Umami Analytics, which
                            does not use cookies and collects only anonymized aggregate data (page views, visit duration).
                            No personally identifiable information is collected through website analytics.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Translation platform:</span> We operate a self-hosted
                            Traduora instance for managing app translations. When you create an account, we process your
                            email address and authentication credentials. This platform is intended for contributors and
                            collaborators.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">How we use your information</h2>
                        <p>We process personal data only where we have a lawful basis to do so:</p>
                        <ul class="list-disc space-y-2 pl-5">
                            <li>Account management and sync service: contractual necessity (GDPR Art. 6(1)(b))</li>
                            <li>Payment processing: contractual necessity (GDPR Art. 6(1)(b))</li>
                            <li>Security logging and fraud prevention: legitimate interest (GDPR Art. 6(1)(f))</li>
                            <li>Transactional emails (account verification, password resets): contractual necessity (GDPR Art. 6(1)(b))</li>
                        </ul>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Encryption and security</h2>
                        <p>We use the following technical measures to protect your data:</p>
                        <ul class="list-disc space-y-2 pl-5">
                            <li>End-to-end encryption using AES-256-GCM and XChaCha20-Poly1305</li>
                            <li>Post-quantum ML-KEM-768 encryption for server-side metadata</li>
                            <li>Argon2id key derivation for encryption keys</li>
                            <li>Zero-knowledge architecture. Our servers never see plaintext note content.</li>
                            <li>WebAuthn/FIDO2 passkey authentication</li>
                            <li>HMAC-hashed session tokens (never stored in plaintext)</li>
                            <li>Email addresses stored as HMAC hashes and ML-KEM encrypted blobs</li>
                            <li>IP addresses truncated to subnet (/24) for privacy</li>
                        </ul>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Data retention</h2>
                        <ul class="list-disc space-y-2 pl-5">
                            <li>Account data is retained while your account is active and deleted within 30 days of a deletion request.</li>
                            <li>Sync data on the Basic plan: version history retained for 30 days.</li>
                            <li>Sync data on Pro, Team, and Enterprise plans: unlimited version history.</li>
                            <li>Session tokens: 24-hour TTL, maximum 30-day age.</li>
                            <li>Audit logs (Enterprise only): retained for 1 year.</li>
                            <li>Local app data: stored on your device until you delete it.</li>
                        </ul>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Sub-processors</h2>
                        <p>
                            We use the following third-party services to operate Beaver Sync. Each sub-processor handles
                            data on our behalf:
                        </p>
                        <div class="overflow-x-auto rounded-2xl border border-line">
                            <table class="min-w-full text-left text-sm">
                                <thead class="bg-surface text-ink">
                                    <tr>
                                        <th class="px-4 py-3 font-medium">Service</th>
                                        <th class="px-4 py-3 font-medium">Purpose</th>
                                        <th class="px-4 py-3 font-medium">Data shared</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-line">
                                    <tr>
                                        <td class="px-4 py-3"><a class="text-brand-ink underline underline-offset-4" href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare R2</a></td>
                                        <td class="px-4 py-3">Object storage</td>
                                        <td class="px-4 py-3">Encrypted note blobs (E2E encrypted)</td>
                                    </tr>
                                    <tr>
                                        <td class="px-4 py-3"><a class="text-brand-ink underline underline-offset-4" href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">Stripe</a></td>
                                        <td class="px-4 py-3">Payment processing</td>
                                        <td class="px-4 py-3">Customer ID, subscription ID, transaction metadata</td>
                                    </tr>
                                    <tr>
                                        <td class="px-4 py-3"><a class="text-brand-ink underline underline-offset-4" href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Resend</a></td>
                                        <td class="px-4 py-3">Transactional email</td>
                                        <td class="px-4 py-3">Email address (via encrypted alias), email content</td>
                                    </tr>
                                    <tr>
                                        <td class="px-4 py-3"><a class="text-brand-ink underline underline-offset-4" href="https://glitchtip.com/privacy" target="_blank" rel="noopener noreferrer">GlitchTip</a></td>
                                        <td class="px-4 py-3">Error monitoring</td>
                                        <td class="px-4 py-3">Error events (PII automatically stripped)</td>
                                    </tr>
                                    <tr>
                                        <td class="px-4 py-3"><a class="text-brand-ink underline underline-offset-4" href="https://www.apple.com/legal/privacy/en-ww/" target="_blank" rel="noopener noreferrer">Apple App Store</a></td>
                                        <td class="px-4 py-3">In-app purchases (iOS)</td>
                                        <td class="px-4 py-3">Transaction ID, subscription status</td>
                                    </tr>
                                    <tr>
                                        <td class="px-4 py-3"><a class="text-brand-ink underline underline-offset-4" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Play</a></td>
                                        <td class="px-4 py-3">In-app purchases (Android)</td>
                                        <td class="px-4 py-3">Purchase token, subscription status</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">International data transfers</h2>
                        <p>
                            Some of our sub-processors (Cloudflare, Stripe) may process data in jurisdictions outside the
                            European Economic Area (EEA). Where this occurs, we rely on Standard Contractual Clauses (SCCs)
                            approved by the European Commission. Your end-to-end encrypted note content stays protected
                            regardless of where it is stored.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Your rights</h2>
                        <p>Under the GDPR and other applicable data protection laws, you have the following rights:</p>
                        <ul class="list-disc space-y-2 pl-5">
                            <li>Right of access (Art. 15): request a copy of the personal data we hold about you</li>
                            <li>Right to rectification (Art. 16): request correction of inaccurate personal data</li>
                            <li>Right to erasure (Art. 17): request deletion of your personal data</li>
                            <li>Right to data portability (Art. 20): export your data in a structured, machine-readable format</li>
                            <li>Right to object (Art. 21): object to processing based on legitimate interests</li>
                            <li>Right to restrict processing (Art. 18): request restriction of processing in certain circumstances</li>
                            <li>Right to lodge a complaint (Art. 77): file a complaint with your local supervisory authority</li>
                        </ul>
                        <p>
                            You can exercise most of these rights directly through your Beaver Sync account settings. For
                            account deletion, use the account settings page. For other requests, contact us at
                            <a class="text-brand-ink underline underline-offset-4" href="mailto:danielerolli@proton.me">danielerolli@proton.me</a>.
                            We will respond within 30 days.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Desktop app users:</span> Your data is stored locally on your
                            device and we have no access to it. You can delete your data at any time by removing the app and
                            its data from your device.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Data breach notification</h2>
                        <p>
                            If a personal data breach occurs, we will notify the relevant supervisory authority within 72
                            hours and affected users without undue delay where the breach is likely to result in a high risk
                            to your rights and freedoms (GDPR Arts. 33-34).
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Children's privacy</h2>
                        <p>
                            Beaver Notes is not intended for children under the age of 13. We do not knowingly collect
                            personal information from children. If such information is identified, it will be deleted promptly.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Cookies</h2>
                        <p>
                            Beaver Sync uses a single strictly necessary session cookie (<code class="rounded bg-neutral-500/10 px-1 py-0.5 font-mono text-[0.9em] text-ink">bsession</code>)
                            for authentication. This cookie is HttpOnly (not accessible via JavaScript), Secure (transmitted
                            only over HTTPS in production), and SameSite=Strict (not sent with cross-site requests).
                        </p>
                        <p>No tracking cookies, advertising cookies, or analytics cookies are used.</p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Changes to this policy</h2>
                        <p>
                            We may update this Privacy Policy to reflect changes in our practices or legal requirements.
                            Updates will be published on our website with a revised effective date. Material changes will be
                            communicated via email or in-app notification.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Contact</h2>
                        <p>
                            For questions or requests regarding this Privacy Policy, contact us at
                            <a class="text-brand-ink underline underline-offset-4" href="mailto:danielerolli@proton.me">danielerolli@proton.me</a>.
                        </p>
                    </section>
                </div>
            </div>
        </section>
    </div>
</template>
