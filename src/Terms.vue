<template>
    <div class="bg-bg">
        <section class="wrap py-16 sm:py-24">
            <div class="mx-auto max-w-3xl">
                <p class="text-sm font-medium text-brand-ink">Legal</p>
                <h1 class="h2 mt-3">Terms of Service</h1>
                <p class="mt-4 text-sm text-muted">Effective date: August 8, 2026</p>

                <div class="mt-10 space-y-10 text-[15px] leading-relaxed text-muted">
                    <section class="space-y-4">
                        <p>
                            Welcome to Beaver. By accessing or using Beaver Notes, Beaver Sync, or any related
                            applications, websites, or services provided by Beaver (collectively, the "Services"), you
                            agree to be bound by these Terms of Service. If you do not agree, do not use the Services.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Acceptance of terms</h2>
                        <p>
                            By using any of the Services, you confirm that you are at least 13 years of age, have read,
                            understood, and agree to comply with these Terms of Service and all applicable laws and
                            regulations.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">License to use</h2>
                        <p>
                            The source code for Beaver Notes is open source and licensed under the
                            <a
                                class="text-brand-ink underline underline-offset-4"
                                href="https://github.com/Beaver-Notes/Beaver-Notes/blob/main/LICENSE"
                                target="_blank"
                                rel="noopener noreferrer"
                            >MIT License</a>.
                            Your rights to use, modify, distribute, and commercialize the software are governed solely by
                            the terms of that license.
                        </p>
                        <p>
                            Beaver Sync is licensed under the
                            <a
                                class="text-brand-ink underline underline-offset-4"
                                href="https://github.com/Beaver-Notes/Beaver-Sync/blob/main/LICENSE"
                                target="_blank"
                                rel="noopener noreferrer"
                            >Apache 2.0 License</a>.
                            Use of Beaver websites, hosted services, and non-code assets is subject to these Terms of Service.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Privacy policy</h2>
                        <p>
                            Please review our
                            <router-link class="text-brand-ink underline underline-offset-4" to="/privacy">Privacy Policy</router-link>
                            to understand how we collect, use, and protect your information.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Account terms</h2>
                        <p>
                            You are responsible for maintaining the security of your account credentials. You must notify
                            us immediately of any unauthorized use of your account. We are not liable for any loss arising
                            from unauthorized use of your credentials.
                        </p>
                        <p>
                            You must be at least 13 years old to create an account. You may not use the Services if you
                            are prohibited from doing so by applicable law.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Data processing</h2>
                        <p>
                            When you use Beaver Sync, we process personal data on your behalf as a data processor under
                            GDPR Article 28. The following terms govern this processing.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Subject matter and duration:</span> We process your encrypted
                            note data, account information, and metadata solely to provide the sync service. Processing
                            continues for the duration of your account.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Nature and purpose:</span> We store end-to-end encrypted note
                            content, synchronize it across your devices, and manage your account. We cannot read your note
                            content due to end-to-end encryption.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Types of personal data:</span> Email address (encrypted),
                            username, IP subnet (truncated), device information, subscription status, and encrypted note content.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Processing instructions:</span> We process data only in
                            accordance with your instructions (to provide the sync service) and as required by applicable
                            law. We will not sell, share, or use your data for advertising or profiling purposes.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Sub-processors:</span> We use the following sub-processors as
                            described in our
                            <router-link class="text-brand-ink underline underline-offset-4" to="/privacy">Privacy Policy</router-link>:
                            Cloudflare R2 (storage), Stripe (payments), Resend (email), GlitchTip (error monitoring), Apple
                            App Store, and Google Play. We will notify you of any changes to our sub-processors.
                        </p>
                        <p>
                            <span class="font-medium text-ink">International transfers:</span> Some sub-processors may process
                            data outside the EEA. We rely on Standard Contractual Clauses (SCCs) and technical safeguards
                            (end-to-end encryption) to protect your data.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Data subject rights:</span> We assist you in fulfilling data
                            subject rights requests. You can export your data, delete your account, and manage your
                            information directly through the Services. For other requests, contact us at
                            <a class="text-brand-ink underline underline-offset-4" href="mailto:danielerolli@proton.me">danielerolli@proton.me</a>.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Security:</span> We use end-to-end encryption (AES-256-GCM,
                            XChaCha20-Poly1305), post-quantum ML-KEM-768 encryption for server metadata, WebAuthn/passkey
                            authentication, and access controls. See our encryption documentation for details.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Data breach notification:</span> If a personal data breach
                            affects your data, we will notify you without undue delay and no later than 72 hours after
                            becoming aware of the breach.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Data retention:</span> We retain your data while your account
                            is active. Upon account deletion, all personal data is removed within 30 days. Basic plan
                            version history is retained for 30 days. Pro, Team, and Enterprise plans have unlimited
                            version history.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Deletion upon termination:</span> Upon termination of your
                            account, we will delete all your personal data within 30 days, except where retention is
                            required by applicable law. You may export your data before termination using the account
                            export feature.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Intellectual property</h2>
                        <p>
                            Except for open-source components licensed under the MIT and Apache 2.0 Licenses, all
                            trademarks, logos, branding, and non-code assets associated with the Services remain the
                            property of their respective owners. No rights are granted to these assets unless expressly stated.
                        </p>
                        <p>
                            <span class="font-medium text-ink">Your content:</span> You retain all rights to your notes and
                            content. We claim no ownership over your data. Your end-to-end encrypted content cannot be
                            accessed by us.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Prohibited use</h2>
                        <p>
                            You agree not to use the Services for any unlawful purpose or in any manner that violates
                            applicable laws, infringes the rights of others, or interferes with the operation or security
                            of the Services. Specifically, you may not:
                        </p>
                        <ul class="list-disc space-y-2 pl-5">
                            <li>Attempt to gain unauthorized access to any part of the Services</li>
                            <li>Interfere with or disrupt the Services or servers</li>
                            <li>Use the Services to transmit malware or harmful content</li>
                            <li>Reverse engineer or attempt to extract source code beyond what is permitted by the open-source license</li>
                            <li>Use automated tools to access the Services in a manner that exceeds reasonable usage</li>
                        </ul>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Service availability</h2>
                        <p>
                            We try to keep the Services available but do not guarantee uninterrupted access. We may perform
                            maintenance, push updates, or experience outages. We are not liable for any downtime or data
                            loss resulting from service interruptions.
                        </p>
                        <p>
                            For paid plans, we target 99.9% uptime. This is a target, not a guarantee. Planned maintenance
                            windows will be communicated in advance when possible.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Disclaimer of warranty</h2>
                        <p>
                            The Services are provided "as is" and "as available," without warranties of any kind, express
                            or implied, including but not limited to warranties of merchantability, fitness for a
                            particular purpose, or non-infringement. We do not warrant that the Services will be
                            error-free, secure, or uninterrupted.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Limitation of liability</h2>
                        <p>
                            To the maximum extent permitted by law, Beaver shall not be liable for any indirect, incidental,
                            special, consequential, or punitive damages arising out of or related to your use of the
                            Services. Our total liability shall not exceed the amount you paid us in the 12 months
                            preceding the claim.
                        </p>
                        <p>
                            We are not liable for loss of data, loss of revenue, or business interruption. You are
                            responsible for maintaining backups of your data. Our account export feature is provided for
                            your convenience.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Indemnification</h2>
                        <p>
                            You agree to indemnify and hold harmless Beaver and its contributors from any claims, losses,
                            damages, or expenses arising from your use of the Services or violation of these Terms.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Changes to terms</h2>
                        <p>
                            These Terms may be updated from time to time. Continued use of the Services after changes are
                            posted constitutes acceptance of the revised Terms. Material changes will be communicated via
                            email or in-app notification at least 30 days before they take effect.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Termination</h2>
                        <p>
                            You may terminate your account at any time through your account settings. Access to the
                            Services may also be suspended or terminated at any time if you violate these Terms or
                            applicable law.
                        </p>
                        <p>
                            Upon termination, you may export your data within 30 days. After this period, all personal
                            data will be permanently deleted. Open-source license rights granted under the MIT and Apache
                            2.0 Licenses are unaffected.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Governing law</h2>
                        <p>
                            These Terms are governed by and construed in accordance with the laws of Italy, without regard
                            to conflict-of-law principles. Any disputes arising from these Terms shall be resolved in the
                            courts of Italy.
                        </p>
                    </section>

                    <section class="space-y-4">
                        <h2 class="h3">Contact</h2>
                        <p>
                            For questions regarding these Terms, contact
                            <a class="text-brand-ink underline underline-offset-4" href="mailto:danielerolli@proton.me">danielerolli@proton.me</a>.
                        </p>
                    </section>
                </div>
            </div>
        </section>
    </div>
</template>
