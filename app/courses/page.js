import Link from 'next/link';

export const metadata = {
    title: 'Digital Marketing Courses | School of Odd Thinkers',
    description: 'Flagship 3-month program, 1-month sprint courses in SEO, Social Media, Paid Ads, and 2-week tool certifications. Live online classes. Real projects.',
};

export default function CoursesPage() {
    const modules = [
        { week: '1–2', module: 'Marketing Strategy & Brand Fundamentals', tools: 'Notion, Canva, ChatGPT' },
        { week: '3–4', module: 'Content Marketing & Copywriting', tools: 'Claude, Hemingway, Jasper' },
        { week: '5–6', module: 'SEO — On-Page, Technical & Off-Page', tools: 'Ahrefs, SEMrush, Screaming Frog, GSC' },
        { week: '7–8', module: 'Social Media Marketing (Organic)', tools: 'Meta Suite, Instagram, LinkedIn, Canva, CapCut' },
        { week: '9–10', module: 'Paid Advertising — Meta & Google', tools: 'Meta Ads Manager, Google Ads, GTM' },
        { week: '11', module: 'Email Marketing & Automation', tools: 'Mailchimp, n8n, Klaviyo' },
        { week: '12', module: 'Analytics, Reporting & Portfolio Week', tools: 'GA4, Looker Studio, Notion' },
    ];

    return (
        <>
            {/* Hero */}
            <section className="hero section-warm">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-display)' }}>Every skill. Every format. One school.</h1>
                    <p className="section-subtitle" style={{ margin: '12px auto 0', maxWidth: 640 }}>Whether you want complete depth, single-channel speed, or a specific tool certification — there&apos;s a program built for your timeline.</p>
                </div>
            </section>

            {/* Flagship */}
            <section className="section section-white">
                <div className="container">
                    <div className="section-label fade-up">// FLAGSHIP PROGRAM</div>
                    <div className="grid-2" style={{ alignItems: 'flex-start', gridTemplateColumns: '1.5fr 1fr' }}>
                        <div className="fade-up">
                            <span className="pill pill-coral-solid" style={{ marginBottom: 16 }}>FLAGSHIP PROGRAM</span>
                            <h2>Digital Marketing Pro Program</h2>
                            <p className="section-subtitle">12 weeks from zero to fully employable. The only program where your portfolio is built inside the course.</p>

                            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', margin: '24px 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                                <span>📅 12 Weeks</span><span>🎥 Live + Recorded</span><span>👥 3x/week</span><span>🎯 Max 30 students</span><span>🌐 English + Hindi</span>
                            </div>

                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 24, fontSize: '0.92rem' }}>Not a theory overview with a certificate at the end. The Pro Program is built the way an agency would onboard a new hire — with real tools, real briefs, and real accountability.</p>

                            <h3 style={{ marginBottom: 16, marginTop: 32 }}>Module Breakdown</h3>
                            <table className="module-table">
                                <thead>
                                    <tr><th>Week</th><th>Module</th><th>Tools Used</th></tr>
                                </thead>
                                <tbody>
                                    {modules.map((m, i) => (
                                        <tr key={i}><td>{m.week}</td><td>{m.module}</td><td>{m.tools}</td></tr>
                                    ))}
                                </tbody>
                            </table>

                            <h3 style={{ marginTop: 32, marginBottom: 12 }}>What You Get</h3>
                            <ul style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 2 }}>
                                {['36 live sessions (recorded + available 24/7)', 'Real client project in weeks 10–12', 'Resume, LinkedIn profile, and portfolio review', '6 months placement support post-graduation', 'Lifetime alumni Discord access', 'Certificate of completion (PDF + LinkedIn-shareable)'].map((item, i) => (
                                    <li key={i} style={{ paddingLeft: 16, position: 'relative' }}><span style={{ position: 'absolute', left: 0, color: 'var(--red-coral)' }}>✓</span> {item}</li>
                                ))}
                            </ul>

                            <h3 style={{ marginTop: 24, marginBottom: 12 }}>Career Outcomes</h3>
                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                {['Social Media Manager', 'SEO Executive', 'Performance Marketer', 'Content Strategist', 'Growth Marketer', 'Marketing Coordinator'].map(r => (
                                    <span key={r} className="pill pill-coral">{r}</span>
                                ))}
                            </div>
                        </div>

                        <div className="sticky-card fade-up">
                            <div className="price">₹29,999</div>
                            <div className="emi">or ₹2,500/month EMI</div>
                            <div style={{ margin: '20px 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                <p>📅 Next batch: March 15, 2025</p>
                                <p style={{ color: 'var(--red-coral)', fontWeight: 600, marginTop: 4 }}>🔥 8 seats left in this batch</p>
                            </div>
                            <Link href="/register" className="btn btn-primary btn-full" style={{ marginBottom: 12 }}>Enroll Now →</Link>
                            <button className="btn btn-secondary btn-full">Download Full Syllabus</button>
                            <p style={{ textAlign: 'center', marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Full refund within 7 days of course start</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sprint Courses */}
            <section className="section section-bg">
                <div className="container">
                    <div className="fade-up">
                        <div className="section-label">// 1-MONTH SPRINTS</div>
                        <h2>Deep expertise. Fast.</h2>
                        <p className="section-subtitle">Four weeks of concentrated focus on one channel. More depth than a module, more speed than a full program.</p>
                    </div>
                    <div className="grid-3" style={{ marginTop: 32 }}>
                        {[
                            { t: 'SEO Mastery Sprint', d: 'The most complete standalone SEO course available at this price point. From understanding crawling to building an off-page strategy and delivering client reports.', tools: 'Ahrefs, SEMrush, Screaming Frog, GSC, Surfer SEO', roles: 'SEO Specialist · SEO Executive · Freelance Consultant', fee: '₹9,999' },
                            { t: 'Social Media Marketing Sprint', d: 'Platform strategy, content creation with CapCut and Canva, community building, influencer marketing, and analytics that matter.', tools: 'Meta Business Suite, Canva, CapCut, Later, Hootsuite', roles: 'Social Media Manager · Content Creator · Community Manager', fee: '₹9,999' },
                            { t: 'Paid Advertising Sprint', d: 'Meta Ads + Google Ads from zero to campaign-ready. Retargeting, budget management, ROAS optimisation, and client reporting.', tools: 'Meta Ads Manager, Google Ads, GTM, GA4, Looker Studio', roles: 'Performance Marketer · Media Buyer · PPC Executive', fee: '₹9,999' },
                        ].map((c, i) => (
                            <div key={i} className="card fade-up" style={{ borderTop: '3px solid var(--red-coral)' }}>
                                <h3 style={{ marginBottom: 8, fontSize: '1.15rem' }}>{c.t}</h3>
                                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>{c.d}</p>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 8 }}><strong>Tools:</strong> {c.tools}</p>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 16 }}><strong>Outcomes:</strong> {c.roles}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                                    <span style={{ fontWeight: 700, color: 'var(--red-coral)', fontSize: '1.1rem' }}>{c.fee}</span>
                                    <span className="pill pill-coral">4 Weeks</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className="section section-white">
                <div className="container">
                    <div className="fade-up">
                        <div className="section-label">// 2-WEEK CERTIFICATIONS</div>
                        <h2>Master one tool. Completely.</h2>
                        <p className="section-subtitle">Short, focused certifications for professionals, students, and freelancers who want to add a specific high-demand tool to their service stack.</p>
                    </div>
                    <div className="grid-3" style={{ marginTop: 32 }}>
                        {[
                            { t: 'AI Website Builder', d: '3 complete websites for your portfolio. Framer AI, Webflow, Durable.', fee: '₹4,999', icon: '🌐' },
                            { t: 'AI App Builder', d: '2 functional no-code apps. Bubble, Glide, Softr, Bolt.new.', fee: '₹4,999', icon: '📱' },
                            { t: 'n8n Automation', d: '5 live automation workflows. n8n, Make, Zapier, Airtable.', fee: '₹4,999', icon: '⚡' },
                            { t: 'CapCut for Creators', d: '10 edited videos for portfolio. CapCut mobile + desktop.', fee: '₹3,999', icon: '🎬' },
                            { t: 'Photography for Marketing', d: 'Product + portrait shoot portfolio. Lightroom, Snapseed.', fee: '₹4,999', icon: '📸' },
                            { t: 'AI Content & Copywriting', d: 'Prompt engineering, ad copy, SEO briefs, brand voice with AI.', fee: '₹3,999', icon: '✍️' },
                        ].map((c, i) => (
                            <div key={i} className="card fade-up" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{c.icon}</div>
                                <h3 style={{ marginBottom: 8 }}>{c.t}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>{c.d}</p>
                                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, alignItems: 'center' }}>
                                    <span style={{ fontWeight: 700, color: 'var(--red-coral)' }}>{c.fee}</span>
                                    <span className="pill pill-coral">2 Weeks</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Comparison Table */}
            <section className="section section-gray">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: 32 }} className="fade-up">
                        <h2>Compare programs at a glance.</h2>
                    </div>
                    <div className="fade-up" style={{ overflowX: 'auto' }}>
                        <table className="comparison-table">
                            <thead>
                                <tr><th>Feature</th><th>Pro Program</th><th>Sprint Course</th><th>Certification</th></tr>
                            </thead>
                            <tbody>
                                {[
                                    ['Duration', '12 Weeks', '4 Weeks', '2 Weeks'],
                                    ['Format', 'Live + Recorded', 'Live + Recorded', 'Live + Recorded'],
                                    ['Real Project', 'Yes', 'Yes', 'No'],
                                    ['Placement Support', '6 months', '3 months', 'No'],
                                    ['Resume Review', 'Yes', 'Yes', 'No'],
                                    ['Certificate', 'Yes', 'Yes', 'Yes'],
                                    ['Alumni Access', 'Lifetime', '1 Year', '6 Months'],
                                    ['Starting Fee', '₹29,999', '₹9,999', '₹3,999'],
                                ].map((row, i) => (
                                    <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="section section-coral" style={{ padding: '56px 0' }}>
                <div className="container">
                    <div className="cta-strip">
                        <div>
                            <h2 style={{ color: '#fff', fontFamily: 'var(--font-display)' }}>Ready to start?</h2>
                            <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 8 }}>Talk to a counsellor and find the right program for your goals.</p>
                        </div>
                        <Link href="/register" className="btn btn-white">Enroll Now →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
