import Link from 'next/link';

export const metadata = { title: 'Free Career Audit | School of Odd Thinkers', description: '30 minutes with a marketing career counsellor. Honest assessment. Clear direction. No pitch.' };

export default function CareerAuditPage() {
    const timeSlots = ['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'];

    return (
        <>
            <section className="hero section-warm dot-pattern">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-display)' }}>30 minutes. Your whole career, mapped.</h1>
                    <p className="section-subtitle" style={{ margin: '12px auto 0', maxWidth: 560 }}>A one-on-one session with a marketing career counsellor. Honest assessment. Clear direction. No pitch.</p>
                </div>
            </section>

            <section className="section section-white">
                <div className="container">
                    <div className="section-label fade-up">// WHAT THE AUDIT COVERS</div>
                    <div className="grid-3" style={{ marginTop: 20, marginBottom: 48 }}>
                        {[
                            { icon: '🔍', t: 'Skills Assessment', d: 'What you already have that\'s valuable in the current market' },
                            { icon: '📊', t: 'Gap Analysis', d: 'The exact 2–3 things holding your career back right now' },
                            { icon: '🛤️', t: 'Career Path Options', d: '3 different routes based on your timeline and goals' },
                            { icon: '💰', t: 'Salary Reality Check', d: 'Realistic earning potential in 6 months and 2 years' },
                            { icon: '🎯', t: 'Honest Recommendation', d: 'Whether our programs are the right fit — and if not, we\'ll tell you' },
                        ].map((c, i) => (
                            <div key={i} className="card fade-up" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2.2rem', marginBottom: 12 }}>{c.icon}</div>
                                <h3 style={{ marginBottom: 8 }}>{c.t}</h3>
                                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{c.d}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid-2" style={{ alignItems: 'flex-start' }}>
                        <div className="fade-up">
                            <h2 style={{ marginBottom: 24 }}>Book your free audit</h2>
                            <form onSubmit={e => e.preventDefault()}>
                                <div className="grid-2" style={{ gap: 16 }}>
                                    <div className="form-group"><label>Full Name *</label><input type="text" placeholder="Your name" required /></div>
                                    <div className="form-group"><label>Email *</label><input type="email" placeholder="you@email.com" required /></div>
                                </div>
                                <div className="grid-2" style={{ gap: 16 }}>
                                    <div className="form-group"><label>Phone *</label><input type="tel" placeholder="+91 XXXXX XXXXX" required /></div>
                                    <div className="form-group"><label>Current Role</label><input type="text" placeholder="e.g. Marketing Intern" /></div>
                                </div>
                                <div className="form-group">
                                    <label>Years of Experience</label>
                                    <select><option>0 (Student/Fresher)</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select>
                                </div>
                                <div className="form-group"><label>Where do you want to be in 1 year?</label><textarea placeholder="Describe your career goal..." /></div>
                                <div className="form-group"><label>Select Date</label><input type="date" /></div>
                                <div className="form-group">
                                    <label>Select Time Slot (IST)</label>
                                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                        {timeSlots.map(t => (
                                            <label key={t} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 14px', border: '1.5px solid var(--border)', borderRadius: 8, cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.2s' }}>
                                                <input type="radio" name="timeSlot" value={t} style={{ accentColor: 'var(--red-coral)' }} /> {t}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 8 }}>Book My Free Audit →</button>
                            </form>
                        </div>
                        <div className="fade-up" style={{ paddingTop: 20 }}>
                            <div className="card" style={{ borderLeft: '4px solid var(--yellow)', marginBottom: 24 }}>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                                    <strong style={{ color: 'var(--text)' }}>Limited slots:</strong> We conduct a limited number of free audits each week to keep quality high. Book early to get your preferred slot.
                                </p>
                            </div>
                            <div className="card" style={{ background: 'var(--gray)' }}>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.7, fontStyle: 'italic' }}>
                                    &quot;This session isn&apos;t for people who want a 2-minute answer. It&apos;s for people who are seriously thinking about a career in digital marketing and want a real conversation.&quot;
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
