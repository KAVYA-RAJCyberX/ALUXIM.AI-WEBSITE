import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms-of-service")({
    component: TermsOfServicePage,
});

function TermsOfServicePage() {
    return (
        <main className="max-w-4xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="mb-16">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Legal</p>
                <h1 className="text-4xl font-medium tracking-tight mb-4">Terms of Service</h1>
                <p className="text-muted-foreground text-sm">Effective Date: June 1, 2026 &nbsp;·&nbsp; Last Updated: June 2026</p>
            </div>

            <div className="space-y-12 text-sm leading-relaxed">

                <p className="text-muted-foreground">
                    These Terms of Service ("Terms") govern your access to and use of the Aluxim AI Labs website at aluxim.in and any related products, services, or content offered by Aluxim Pvt Ltd ("Aluxim," "we," "us," or "our"). By accessing or using our website or services, you confirm that you have read, understood, and agree to be bound by these Terms.
                </p>

                {/* Section 1 */}
                <Section title="1. About Aluxim AI Labs">
                    <p className="text-muted-foreground mb-4">
                        Aluxim AI Labs is a product of Aluxim Pvt Ltd, an AI technology company incorporated under the laws of India. We develop and deploy AI-powered industrial safety and hazard detection systems including SafetyVision, HazardAI, EdgeGuard, and related software and services.
                    </p>
                    <address className="not-italic text-muted-foreground border-l-2 border-border pl-4">
                        Aluxim Pvt Ltd<br />
                        705B, Suratwaaal Mark Plaza,<br />
                        Infotech Park (Hinjawadi),<br />
                        Pune, Haveli, Maharashtra, India — 411057
                    </address>
                </Section>

                {/* Section 2 */}
                <Section title="2. Use of the Website">
                    <SubSection title="2.1 Permitted Use">
                        <p className="text-muted-foreground">
                            You may use our website for lawful purposes only — specifically to learn about our products and services, contact our team, read our blog content, and submit enquiries or job applications.
                        </p>
                    </SubSection>
                    <SubSection title="2.2 Prohibited Use">
                        <p className="text-muted-foreground mb-3">You agree not to:</p>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            <li>Use the website in any way that violates applicable Indian or international law.</li>
                            <li>Attempt to gain unauthorized access to any part of our website, servers, or connected systems.</li>
                            <li>Introduce malware, viruses, or any malicious code to our systems.</li>
                            <li>Scrape or extract content from our website using automated tools without prior written consent.</li>
                            <li>Impersonate Aluxim, our employees, or any other person or entity.</li>
                            <li>Use our website to distribute unsolicited commercial communications (spam).</li>
                            <li>Attempt to reverse-engineer, decompile, or disassemble any software or technology underlying our products.</li>
                        </ul>
                        <p className="text-muted-foreground mt-4">We reserve the right to restrict or terminate your access to the website at any time, without notice, for any violation of these Terms.</p>
                    </SubSection>
                </Section>

                {/* Section 3 */}
                <Section title="3. Our Products and Services">
                    <SubSection title="3.1 Product Information">
                        <p className="text-muted-foreground">
                            Information about our AI products on this website is provided for general informational purposes. Product capabilities and availability may change. Nothing on this website constitutes a binding offer or guarantee of specific product features unless confirmed in a written contract.
                        </p>
                    </SubSection>
                    <SubSection title="3.2 Service Agreements">
                        <p className="text-muted-foreground">
                            The actual delivery, licensing, and support of Aluxim's AI products are governed by separate written agreements (Master Service Agreements, License Agreements, or Statements of Work) between Aluxim and the client organization. In the event of any conflict between these Terms and a signed service agreement, the signed service agreement takes precedence.
                        </p>
                    </SubSection>
                    <SubSection title="3.3 Demo Requests">
                        <p className="text-muted-foreground">
                            Submitting a demo request does not create a binding contract or obligation on either party. Demos are provided at Aluxim's discretion and subject to scheduling availability.
                        </p>
                    </SubSection>
                </Section>

                {/* Section 4 */}
                <Section title="4. Intellectual Property">
                    <SubSection title="4.1 Aluxim's Intellectual Property">
                        <p className="text-muted-foreground">
                            All content on this website — including text, graphics, logos, product names, blog articles, technical descriptions, and software — is the intellectual property of Aluxim Pvt Ltd and is protected under Indian copyright, trademark, and intellectual property laws. You may not copy, reproduce, distribute, or create derivative works of any content without our prior written permission.
                        </p>
                    </SubSection>
                    <SubSection title="4.2 Trademarks">
                        <p className="text-muted-foreground">
                            "Aluxim," "AluximAI," "SafetyVision," "HazardAI," "EdgeGuard," and "VisionIQ" are trademarks or proprietary names of Aluxim Pvt Ltd. Unauthorized use of these marks is strictly prohibited.
                        </p>
                    </SubSection>
                    <SubSection title="4.3 Your Content">
                        <p className="text-muted-foreground">
                            If you submit any content to us (such as messages, feedback, or application materials), you grant Aluxim a non-exclusive, royalty-free license to use that content solely for the purpose of responding to your inquiry or processing your application.
                        </p>
                    </SubSection>
                </Section>

                {/* Section 5 */}
                <Section title="5. Disclaimer of Warranties">
                    <p className="text-muted-foreground mb-3">
                        Our website and its content are provided on an "as is" and "as available" basis, without warranties of any kind. To the fullest extent permitted by applicable law, Aluxim disclaims all warranties, including:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li>Implied warranties of merchantability, fitness for a particular purpose, or non-infringement.</li>
                        <li>That the website will be uninterrupted, error-free, or free of harmful components.</li>
                        <li>That information on the website is complete, accurate, or current at all times.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">Nothing on this website constitutes professional legal, financial, engineering, or safety compliance advice. Consult a qualified professional for specific guidance.</p>
                </Section>

                {/* Section 6 */}
                <Section title="6. Limitation of Liability">
                    <p className="text-muted-foreground mb-3">
                        To the maximum extent permitted by Indian law, Aluxim Pvt Ltd, its directors, employees, partners, and agents shall not be liable for:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li>Any indirect, incidental, consequential, special, or punitive damages arising from your use of this website.</li>
                        <li>Any loss of data, revenue, profits, or business opportunities from reliance on website information.</li>
                        <li>Any damages from unauthorized access to or alteration of your data or communications.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                        Our total liability for any claim arising from your use of this website shall not exceed INR 5,000 (Indian Rupees Five Thousand), to the extent permitted by law. This limitation applies to the website only — liability for our commercial products is governed by the applicable service agreement.
                    </p>
                </Section>

                {/* Section 7 */}
                <Section title="7. Third-Party Links and Services">
                    <p className="text-muted-foreground">
                        Our website may include links to third-party websites or resources provided for convenience only. Aluxim does not endorse or accept responsibility for the content, privacy practices, or availability of any third-party website. Your use of third-party websites is at your own risk.
                    </p>
                </Section>

                {/* Section 8 */}
                <Section title="8. Indemnification">
                    <p className="text-muted-foreground">
                        You agree to indemnify, defend, and hold harmless Aluxim Pvt Ltd and its officers, directors, employees, and agents from any claims, losses, damages, liabilities, and expenses (including reasonable legal fees) arising from your use of the website in violation of these Terms or applicable law.
                    </p>
                </Section>

                {/* Section 9 */}
                <Section title="9. Governing Law and Dispute Resolution">
                    <p className="text-muted-foreground mb-3">
                        These Terms are governed by the laws of India. Any dispute shall first be attempted to be resolved through good-faith negotiation. If unresolved within 30 days, disputes shall be submitted to binding arbitration in accordance with the Arbitration and Conciliation Act, 1996 (India).
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><strong className="text-foreground">Seat of arbitration:</strong> Pune, Maharashtra</li>
                        <li><strong className="text-foreground">Language:</strong> English</li>
                        <li><strong className="text-foreground">Jurisdiction:</strong> Courts of Pune, Maharashtra have exclusive jurisdiction over any matter not subject to arbitration.</li>
                    </ul>
                </Section>

                {/* Section 10 */}
                <Section title="10. Changes to These Terms">
                    <p className="text-muted-foreground">
                        We reserve the right to update or modify these Terms at any time. Changes will be posted on this page with an updated "Last Updated" date. Continued use of our website after changes are posted constitutes your acceptance of the revised Terms.
                    </p>
                </Section>

                {/* Section 11 */}
                <Section title="11. Contact">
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