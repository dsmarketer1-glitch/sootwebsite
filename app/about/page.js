import Link from 'next/link';

export const metadata = { title: 'About Us | School of Odd Thinkers', description: 'Started by agency people who were tired of hiring "trained" marketers who couldn\'t run a real campaign.' };

export default function AboutPage() {
    return (
        <>
            <section className="hero section-warm dot-pattern">
                <div className="container">
                    <div className="hero-split">
                        <div className="hero-content">
                            <h1 style={{ fontFamily: 'var(--font-display)' }}>We are the odd ones.</h1>
                            <p>Started by agency people who were tired of hiring &quot;trained&quot; marketers who couldn&apos;t run a real campaign.</p>
                        </div>
                        <div className="hero-visual"><img src="/soot-logo.png" alt="SOOT" className="hero-mascot" /></div>
                    </div>
                </div>
            </section>

            <section className="section section-white">
                <div className="container">
                    <div className="section-label fade-up">// OUR STORY</div>
                    <h2 className="fade-up" style={{ marginBottom: 40 }}>From 12 students to 2,400+</h2>
                    <div className="timeline fade-up">
                        {[
                            { y: '2019', d: 'Founded in Bangalore by two agency owners tired of finding graduates who had certificates but no skills. Started with 12 students in a co-working space.' },
                            { y: '2020', d: 'Moved fully online. Rebuilt the entire curriculum around tools and live campaigns — not textbooks and case studies.' },
                            { y: '2021', d: 'Launched India\'s first AI-integrated digital marketing curriculum. ChatGPT wasn\'t even public yet. We saw it coming.' },
                            { y: '2022', d: 'Crossed 500 students placed. Launched sprint format for professionals who needed depth fast.' },
                            { y: '2023', d: 'Launched the SOOT Talent Pool. Companies started reaching out to us for candidates. 80+ hiring partners in year one.' },
                            { y: '2024', d: 'Crossed 1,000 students placed. Launched certification programs for trending tools.' },
                            { y: '2025', d: '2,400+ students. 94% placement rate. 120+ hiring partners. Still building. Still unconventional.' },
                        ].map((t, i) => (
                            <div key={i} className="timeline-item"><div className="year">{t.y}</div><p>{t.d}</p></div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-warm" style={{ padding: '56px 0' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontFamily: 'var(--font-display)', maxWidth: 800, margin: '0 auto', fontSize: 'clamp(1.4rem, 3.5vw, 2.2rem)' }} className="fade-up">
                        &quot;Digital marketing is the most learnable, most hireable, most freeing skill in the modern economy. Most schools hide that behind unnecessary complexity. We don&apos;t.&quot;
                    </h2>
                </div>
            </section>

            <section className="section section-white">
                <div className="container">
                    <div className="section-label fade-up">// MEET THE TEAM</div>
                    <h2 className="fade-up" style={{ marginBottom: 32 }}>Trainers who still do the work.</h2>
                    <div className="grid-4 fade-up">
                        {[
                            { name: 'Vikram Desai', role: 'Founder & Lead Trainer', bg: 'Ex-Performance Marketing Head, managed ₹50Cr+ in ad spend', spec: 'Paid Advertising, Marketing Strategy' },
                            { name: 'Meera Krishnan', role: 'Co-Founder & SEO Lead', bg: 'Built 3 content sites to 100K+ monthly organic traffic', spec: 'SEO, Content Strategy' },
                            { name: 'Aarav Patel', role: 'Social Media Lead Trainer', bg: 'Managed accounts with 1M+ combined followers, 8+ years', spec: 'Social Media Marketing, Creator Strategy' },
                            { name: 'Neha Gupta', role: 'AI & Automation Lead', bg: 'No-code developer, runs 3 SaaS products, n8n contributor', spec: 'AI Tools, Automation, No-Code' },
                        ].map((t, i) => (
                            <div key={i} className="card" style={{ textAlign: 'center' }}>
                                <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, var(--red-coral), var(--dark-red))', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                                    {t.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>{t.name}</h3>
                                <p style={{ color: 'var(--red-coral)', fontSize: '0.82rem', fontWeight: 600, marginBottom: 8 }}>{t.role}</p>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 6 }}>{t.bg}</p>
                                <span className="pill pill-coral" style={{ fontSize: '0.72rem' }}>{t.spec}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-gray">
                <div className="container">
                    <div className="section-label fade-up">// OUR VALUES</div>
                    <h2 className="fade-up" style={{ marginBottom: 32 }}>What we actually believe.</h2>
                    <div className="grid-2 fade-up">
                        {[
                            { t: 'Honest over impressive', d: 'We tell you what you\'ll earn in your first job — not in your dream scenario five years from now.' },
                            { t: 'Tools over theory', d: 'Every module has a tool you\'ll be using in the real world the same week you learn it in class.' },
                            { t: 'Outcomes over attendance', d: 'We care whether you got placed and whether you\'re growing. Not whether you showed up to every class.' },
                            { t: 'Community over competition', d: 'Your batchmates are your future colleagues, collaborators, and career network. We build that culture intentionally.' },
                        ].map((v, i) => (
                            <div key={i} className="value-block">{<h3>{v.t}</h3>}<p>{v.d}</p></div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-white" style={{ padding: '48px 0', textAlign: 'center' }}>
                <div className="container">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 20, fontFamily: 'var(--font-mono)' }}>As Featured In</p>
                    <div className="logo-strip fade-up">
                        {['YourStory', 'Inc42', 'ET Education', 'LinkedIn Top Voices', 'Josh Talks'].map(l => <span key={l}>{l}</span>)}
                    </div>
                    <p style={{ marginTop: 16, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Media inquiries: press@schoolofoddthinkers.com</p>
                </div>
            </section>
        </>
    );
}
