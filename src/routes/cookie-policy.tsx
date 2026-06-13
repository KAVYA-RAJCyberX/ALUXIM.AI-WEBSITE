import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cookie-policy")({
    component: CookiePolicyPage,
});

function CookiePolicyPage() {
    return (
        <main className="max-w-4xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="mb-16">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Legal</p>
                <h1 className="text-4xl font-medium tracking-tight mb-4">Cookie Policy</h1>
                <p className="text-muted-foreground text-sm">Effective Date: June 1, 2026 &nbsp;·&nbsp; Last Updated: June 2026</p>
            </div>

            <div className="space-y-12 text-sm leading-relaxed">

                <p className="text-muted-foreground">
                    This Cookie Policy explains what cookies are, what types of cookies Aluxim AI Labs uses on aluxim.in, and how you can manage your cookie preferences.
                </p>

                {/* Section 1 */}
                <Section title="1. What Are Cookies?">
                    <p className="text-muted-foreground">
                        Cookies are small text files stored on your device when you visit a website. They allow the website to remember information about your visit — such as your preferences or whether you've visited before — making your experience smoother and more relevant.
                    </p>
                    <p className="text-muted-foreground">
                        Cookies are not programs and cannot carry viruses or malware. They cannot access other files on your device.
                    </p>
                </Section>

                {/* Section 2 */}
                <Section title="2. What Types of Cookies Do We Use?">

                    {/* 2.1 Strictly Necessary */}
                    <SubSection title="2.1 Strictly Necessary Cookies">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-secondary text-muted-foreground">Always Active</span>
                            <span className="text-muted-foreground text-xs">Cannot be disabled</span>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            These cookies are essential for the website to function. Without them, core features — page navigation, form submissions, and security checks — would not work. They do not collect personally identifiable information.
                        </p>
                        <CookieTable rows={[
                            ["session_id", "—", "Maintains your active session", "Session"],
                            ["csrf_token", "—", "Protects against cross-site request forgery", "Session"],
                        ]} />
                    </SubSection>

                    {/* 2.2 Analytics */}
                    <SubSection title="2.2 Analytics & Performance Cookies">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-secondary text-muted-foreground">Can be disabled</span>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            These cookies help us understand how visitors interact with our website. All data collected is aggregated and anonymous — it cannot be used to identify you personally.
                        </p>
                        <CookieTable rows={[
                            ["_ga", "Google Analytics", "Distinguishes unique visitors", "2 years"],
                            ["_ga_XXXXXX", "Google Analytics", "Tracks session state", "2 years"],
                            ["_gid", "Google Analytics", "Distinguishes visitors per session", "24 hours"],
                        ]} />
                    </SubSection>

                    {/* 2.3 Functional */}
                    <SubSection title="2.3 Functional Cookies">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-secondary text-muted-foreground">Can be disabled</span>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            These cookies enable enhanced functionality and personalization — such as remembering your preferences or pre-filling form fields. Disabling them may reduce the quality of your browsing experience.
                        </p>
                        <CookieTable rows={[
                            ["user_prefs", "—", "Saves your display preferences", "1 year"],
                            ["lang", "—", "Remembers your language preference", "1 year"],
                        ]} />
                    </SubSection>

                    {/* 2.4 Marketing */}
                    <SubSection title="2.4 Marketing & Targeting Cookies">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-secondary text-muted-foreground">Disabled by default</span>
                            <span className="text-muted-foreground text-xs">Enabled only with your consent</span>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            These cookies track browsing activity to deliver advertisements relevant to your interests. We do not use marketing cookies without your explicit consent. You can manage these at any time through our Cookie Preference Centre.
                        </p>
                        <CookieTable rows={[
                            ["_gcl_au", "Google Ads", "Conversion tracking", "90 days"],
                            ["li_sugr", "LinkedIn", "Ad targeting and analytics", "90 days"],
                            ["UserMatchHistory", "LinkedIn", "LinkedIn ad matching", "30 days"],
                        ]} />
                    </SubSection>

                </Section>

                {/* Section 3 */}
                <Section title="3. Third-Party Cookies">
                    <p className="text-muted-foreground mb-3">Some cookies on our website are set by third-party services we use:</p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><strong className="text-foreground">Google Analytics</strong> — website traffic analysis (Google LLC, USA)</li>
                        <li><strong className="text-foreground">Google Maps</strong> — used on our Contact page to display our office location</li>
                        <li><strong className="text-foreground">LinkedIn Insight Tag</strong> — professional audience analytics (LinkedIn Ireland Unlimited Company)</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">Each provider has its own privacy and cookie policy. Aluxim does not control these third-party cookies.</p>
                </Section>

                {/* Section 4 */}
                <Section title="4. How Long Do Cookies Last?">
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><strong className="text-foreground">Session cookies</strong> — temporary, deleted automatically when you close your browser.</li>
                        <li><strong className="text-foreground">Persistent cookies</strong> — remain on your device for a set period or until you manually delete them. Durations are listed in the tables above.</li>
                    </ul>
                </Section>

                {/* Section 5 */}
                <Section title="5. How to Manage Your Cookie Preferences">
                    <SubSection title="5.1 Cookie Preference Centre">
                        <p className="text-muted-foreground">
                            When you first visit aluxim.in, a cookie consent banner will appear. You can accept all cookies, accept only necessary cookies, or customize preferences by category. You can revisit these at any time by clicking the <strong className="text-foreground">"Cookie Settings"</strong> link in the footer.
                        </p>
                    </SubSection>
                    <SubSection title="5.2 Browser Settings">
                        <p className="text-muted-foreground mb-3">Most browsers let you view, manage, and delete cookies through their settings:</p>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            <li><strong className="text-foreground">Google Chrome:</strong> Settings → Privacy and Security → Cookies and other site data</li>
                            <li><strong className="text-foreground">Mozilla Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data</li>
                            <li><strong className="text-foreground">Safari:</strong> Preferences → Privacy → Manage Website Data</li>
                            <li><strong className="text-foreground">Microsoft Edge:</strong> Settings → Cookies and site permissions</li>
                        </ul>
                        <p className="text-muted-foreground mt-3">Note: Disabling all cookies may affect the functionality of this website and others you visit.</p>
                    </SubSection>
                    <SubSection title="5.3 Opt-Out of Google Analytics">
                        <p className="text-muted-foreground">
                            Install the{" "}
                            <a
                                href="https://tools.google.com/dlpage/gaoptout"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-foreground underline underline-offset-4"
                            >
                                Google Analytics Opt-out Browser Add-on
                            </a>{" "}
                            to prevent Google Analytics from collecting your data.
                        </p>
                    </SubSection>
                    <SubSection title="5.4 Opt-Out of LinkedIn Ads">
                        <p className="text-muted-foreground">
                            Manage LinkedIn ad preferences at{" "}
                            <a
                                href="https://www.linkedin.com/psettings/guest-controls/retargeting-opt-out"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-foreground underline underline-offset-4"
                            >
                                LinkedIn Ad Settings
                            </a>.
                        </p>
                    </SubSection>
                </Section>

                {/* Section 6 */}
                <Section title="6. Web Beacons and Similar Technologies">
                    <p className="text-muted-foreground">
                        Our website or emails may occasionally use web beacons (also called "pixel tags" or "clear GIFs") — tiny transparent images embedded in web pages or emails. These are used to understand how users interact with our content (for example, whether an email was opened). Web beacons do not store information on your device.
                    </p>
                </Section>

                {/* Section 7 */}
                <Section title="7. Updates to This Cookie Policy">
                    <p className="text-muted-foreground">
                        We may update this Cookie Policy from time to time. The "Last Updated" date at the top of this page will always reflect the most recent version.
                    </p>
                </Section>

                {/* Section 8 */}
                <Section title="8. Contact Us">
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

function CookieTable({ rows }: { rows: string[][] }) {
    return (
        <div className="border border-border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b border-border bg-secondary/40">
                        <th className="text-left px-4 py-3 font-medium text-xs">Cookie Name</th>
                        <th className="text-left px-4 py-3 font-medium text-xs">Provider</th>
                        <th className="text-left px-4 py-3 font-medium text-xs">Purpose</th>
                        <th className="text-left px-4 py-3 font-medium text-xs">Duration</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {rows.map(([name, provider, purpose, duration]) => (
                        <tr key={name}>
                            <td className="px-4 py-3 font-mono text-xs">{name}</td>
                            <td className="px-4 py-3 text-muted-foreground text-xs">{provider}</td>
                            <td className="px-4 py-3 text-muted-foreground text-xs">{purpose}</td>
                            <td className="px-4 py-3 text-muted-foreground text-xs">{duration}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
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