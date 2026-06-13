import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy-policy")({
    component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
    return (
        <main className="max-w-4xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="mb-16">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Legal</p>
                <h1 className="text-4xl font-medium tracking-tight mb-4">Privacy Policy</h1>
                <p className="text-muted-foreground text-sm">Effective Date: June 1, 2026 &nbsp;·&nbsp; Last Updated: June 2026</p>
            </div>

            <div className="prose prose-sm max-w-none space-y-12 text-sm leading-relaxed">

                <p className="text-muted-foreground">
                    Aluxim AI Labs ("Aluxim," "we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains what information we collect, how we use it, who we share it with, and what rights you have over your data — when you visit our website (aluxim.in), contact us, use our products, or engage with our services.
                </p>

                {/* Section 1 */}
                <Section title="1. Who We Are">
                    <p>Aluxim AI Labs is operated by Aluxim Pvt Ltd, a company incorporated in India with its registered office at:</p>
                    <address className="not-italic mt-4 text-muted-foreground border-l-2 border-border pl-4">
                        Aluxim Pvt Ltd<br />
                        705B, Suratwaaal Mark Plaza,<br />
                        Infotech Park (Hinjawadi),<br />
                        Pune, Haveli, Maharashtra, India — 411057<br /><br />
                        Email: <a href="mailto:Aluxim.mail@gmail.com" className="hover:text-foreground underline underline-offset-4">Aluxim.mail@gmail.com</a><br />
                        Phone: <a href="tel:+919226030588" className="hover:text-foreground underline underline-offset-4">+91 9226030588</a>
                    </address>
                </Section>

                {/* Section 2 */}
                <Section title="2. What Information We Collect">
                    <SubSection title="2.1 Information You Provide Directly">
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            <li><strong className="text-foreground">Contact form submissions:</strong> Your full name, email address, phone number (if provided), company name, and message content.</li>
                            <li><strong className="text-foreground">Demo requests:</strong> Contact details and information about your facility submitted when requesting a product demonstration.</li>
                            <li><strong className="text-foreground">Job applications:</strong> Name, contact information, resume/CV, and any other details submitted through our Careers page or via email.</li>
                            <li><strong className="text-foreground">Email correspondence:</strong> Any personal information included in messages you send to us directly.</li>
                        </ul>
                    </SubSection>
                    <SubSection title="2.2 Information Collected Automatically">
                        <p className="text-muted-foreground mb-3">When you visit aluxim.in, our website and third-party tools may automatically collect:</p>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            <li><strong className="text-foreground">Usage data:</strong> Pages visited, time on page, links clicked, and navigation paths.</li>
                            <li><strong className="text-foreground">Device and browser data:</strong> Browser type, operating system, screen resolution, and device type.</li>
                            <li><strong className="text-foreground">IP address:</strong> Used to estimate general geographic location and for security monitoring.</li>
                            <li><strong className="text-foreground">Cookie data:</strong> See our Cookie Policy for full details.</li>
                        </ul>
                    </SubSection>
                    <SubSection title="2.3 Information from Our AI Products (Client Data)">
                        <p className="text-muted-foreground">
                            If you are a business client using Aluxim's AI safety products (SafetyVision, HazardAI, EdgeGuard, etc.), your deployment may involve the processing of camera footage and sensor data at your facility. This data is processed under a separate data processing agreement and is governed by the terms of your service contract. We do not use client facility data for any purpose outside of delivering the contracted service.
                        </p>
                    </SubSection>
                </Section>

                {/* Section 3 */}
                <Section title="3. How We Use Your Information">
                    <p className="text-muted-foreground mb-4">We use the information we collect for the following purposes:</p>
                    <div className="border border-border rounded-lg overflow-hidden">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border bg-secondary/40">
                                    <th className="text-left px-4 py-3 font-medium">Purpose</th>
                                    <th className="text-left px-4 py-3 font-medium">Legal Basis</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {[
                                    ["Responding to enquiries and contact form submissions", "Legitimate interest / consent"],
                                    ["Providing and delivering our AI products and services", "Performance of contract"],
                                    ["Sending product updates or insights (if opted in)", "Consent"],
                                    ["Processing job applications", "Legitimate interest"],
                                    ["Improving website performance and user experience", "Legitimate interest"],
                                    ["Security monitoring and fraud prevention", "Legitimate interest / legal obligation"],
                                    ["Complying with applicable Indian laws and regulations", "Legal obligation"],
                                ].map(([purpose, basis]) => (
                                    <tr key={purpose}>
                                        <td className="px-4 py-3 text-muted-foreground">{purpose}</td>
                                        <td className="px-4 py-3 text-muted-foreground">{basis}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-muted-foreground mt-4">We do not sell your personal data to any third party. We do not use your data for automated decision-making that has a significant effect on you.</p>
                </Section>

                {/* Section 4 */}
                <Section title="4. Who We Share Your Information With">
                    <ul className="list-disc pl-5 space-y-3 text-muted-foreground">
                        <li><strong className="text-foreground">Technology service providers:</strong> Hosting, email platforms, CRM tools, and analytics services that help us operate our business — under appropriate data processing agreements.</li>
                        <li><strong className="text-foreground">Recruitment platforms:</strong> If you apply for a position, your application may be processed through a third-party applicant tracking system.</li>
                        <li><strong className="text-foreground">Legal and regulatory authorities:</strong> We will disclose information if required by law, court order, or government authority under applicable Indian legislation.</li>
                        <li><strong className="text-foreground">Business transfers:</strong> In the event of a merger, acquisition, or sale of our business, your data may transfer to the successor entity, with appropriate notice.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">We do not share, sell, rent, or trade your personal information with third parties for their own marketing purposes.</p>
                </Section>

                {/* Section 5 */}
                <Section title="5. Data Retention">
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><strong className="text-foreground">Contact and enquiry data:</strong> Up to 2 years from your last interaction.</li>
                        <li><strong className="text-foreground">Job application data:</strong> Up to 1 year if unsuccessful; longer if you join the team.</li>
                        <li><strong className="text-foreground">Website analytics data:</strong> Up to 26 months in aggregated or anonymized form.</li>
                        <li><strong className="text-foreground">Client contract data:</strong> Duration of contract and up to 5 years thereafter, as required by Indian commercial and tax law.</li>
                    </ul>
                </Section>

                {/* Section 6 */}
                <Section title="6. Data Security">
                    <p className="text-muted-foreground mb-3">We implement appropriate technical and organizational measures including:</p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li>HTTPS encryption on all website communications</li>
                        <li>Access controls limiting data access to authorized personnel only</li>
                        <li>Regular security reviews of our systems and practices</li>
                        <li>Secure data storage with reputable cloud and hosting providers</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">No method of internet transmission is 100% secure. If you believe your data has been compromised, please contact us immediately at <a href="mailto:Aluxim.mail@gmail.com" className="hover:text-foreground underline underline-offset-4">Aluxim.mail@gmail.com</a>.</p>
                </Section>

                {/* Section 7 */}
                <Section title="7. Your Rights">
                    <p className="text-muted-foreground mb-3">Under the Digital Personal Data Protection Act, 2023 (India), you have the right to:</p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><strong className="text-foreground">Access:</strong> Request a copy of the personal data we hold about you.</li>
                        <li><strong className="text-foreground">Correction:</strong> Request correction of inaccurate or incomplete data.</li>
                        <li><strong className="text-foreground">Erasure:</strong> Request deletion of your personal data, subject to legal obligations.</li>
                        <li><strong className="text-foreground">Withdraw consent:</strong> Where we process based on consent, you may withdraw it at any time.</li>
                        <li><strong className="text-foreground">Grievance redressal:</strong> Lodge a complaint about how your data has been handled.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">To exercise any of these rights, email <a href="mailto:Aluxim.mail@gmail.com" className="hover:text-foreground underline underline-offset-4">Aluxim.mail@gmail.com</a> with the subject line <strong className="text-foreground">"Data Privacy Request."</strong> We will respond within 30 days.</p>
                </Section>

                {/* Section 8 */}
                <Section title="8. Third-Party Links">
                    <p className="text-muted-foreground">Our website may contain links to third-party websites. We are not responsible for their privacy practices and encourage you to read their policies before providing any personal data.</p>
                </Section>

                {/* Section 9 */}
                <Section title="9. Children's Privacy">
                    <p className="text-muted-foreground">Our website and services are intended for business professionals and are not directed at children under 18. We do not knowingly collect personal data from minors. If we become aware of such data, we will delete it promptly.</p>
                </Section>

                {/* Section 10 */}
                <Section title="10. Changes to This Policy">
                    <p className="text-muted-foreground">We may update this Privacy Policy from time to time. When we make material changes, we will update the "Last Updated" date at the top of this page.</p>
                </Section>

                {/* Section 11 */}
                <Section title="11. Contact Us">
                    <address className="not-italic text-muted-foreground border-l-2 border-border pl-4">
                        Aluxim Pvt Ltd<br />
                        705B, Suratwaaal Mark Plaza, Infotech Park (Hinjawadi),<br />
                        Pune, Haveli, Maharashtra, India — 411057<br /><br />
                        Email: <a href="mailto:Aluxim.mail@gmail.com" className="hover:text-foreground underline underline-offset-4">Aluxim.mail@gmail.com</a><br />
                        Phone: <a href="tel:+919226030588" className="hover:text-foreground underline underline-offset-4">+91 9226030588</a>
                    </address>
                </Section>

            </div>
        </main>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section>
            <h2 className="text-base font-medium mb-4 pb-2 border-b border-border">{title}</h2>
            <div className="space-y-4">{children}</div>
        </section>
    );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="mt-4">
            <h3 className="text-sm font-medium mb-2">{title}</h3>
            {children}
        </div>
    );
}