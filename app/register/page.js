import Link from 'next/link';

export const metadata = { title: 'Register | School of Odd Thinkers', description: 'Enroll for digital marketing courses. Fill in your details and a counsellor will call you within 4 hours.' };

export default function RegisterPage() {
    return (
        <>
            <section className="hero section-warm dot-pattern">
                <div className="container">
                    <div className="grid-2" style={{ alignItems: 'flex-start' }}>
                        <div className="fade-up">
                            <h1 style={{ fontFamily: 'var(--font-display)' }}>One decision.<br />Multiple outcomes.</h1>
                            <p className="section-subtitle">Fill in your details. A counsellor will call you within 4 hours to find the right course for your specific goals.</p>
                            <form onSubmit={e => e.preventDefault()} style={{ marginTop: 32 }}>
                                <div className="grid-2" style={{ gap: 16 }}>
                                    <div className="form-group"><label>Full Name *</label><input type="text" placeholder="Your full name" required /></div>
                                    <div className="form-group"><label>Email Address *</label><input type="email" placeholder="you@email.com" required /></div>
                                </div>
                                <div className="grid-2" style={{ gap: 16 }}>
                                    <div className="form-group"><label>Phone Number *</label><input type="tel" placeholder="+91 XXXXX XXXXX" required /></div>
                                    <div className="form-group"><label>City</label><select><option>Mumbai</option><option>Delhi</option><option>Bangalore</option><option>Hyderabad</option><option>Pune</option><option>Chennai</option><option>Other</option></select></div>
                                </div>
                                <div className="form-group">
                                    <label>Current Status *</label>
                                    <select><option>School Student</option><option>College Student</option><option>Fresh Graduate</option><option>Working Professional 0–2 yrs</option><option>Working Professional 2–5 yrs</option><option>Freelancer</option><option>Business Owner</option></select>
                                </div>
                                <div className="form-group">
                                    <label>Which course are you interested in? *</label>
                                    <select><option>Digital Marketing Pro Program (3 Months)</option><option>SEO Mastery Sprint (1 Month)</option><option>Social Media Sprint (1 Month)</option><option>Paid Advertising Sprint (1 Month)</option><option>AI Website Builder (2 Weeks)</option><option>AI App Builder (2 Weeks)</option><option>n8n Automation (2 Weeks)</option><option>CapCut for Creators (2 Weeks)</option><option>Photography (2 Weeks)</option><option>AI Copywriting (2 Weeks)</option></select>
                                </div>
                                <div className="form-group"><label>How did you hear about us?</label><select><option>Instagram</option><option>LinkedIn</option><option>Google Search</option><option>YouTube</option><option>A Friend</option><option>Other</option></select></div>
                                <div className="form-group"><label>What&apos;s your main goal? (optional)</label><textarea placeholder="Helps us give you the right advice..." style={{ minHeight: 80 }} /></div>
                                <div className="form-group"><label>Preferred batch timing</label><select><option>Weekday Mornings</option><option>Weekday Evenings</option><option>Weekends</option></select></div>
                                <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 8 }}>Request a Free Callback →</button>
                                <p style={{ textAlign: 'center', marginTop: 12, fontSize: '0.82rem', color: 'var(--text-muted)' }}>No commitment required. No spam. One call — that&apos;s it.</p>
                            </form>
                        </div>
                        <div className="fade-up" style={{ paddingTop: 80 }}>
                            <div className="card" style={{ marginBottom: 24 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                                    <span className="stars" style={{ color: 'var(--yellow)', fontSize: '1.2rem' }}>★★★★★</span>
                                    <span style={{ fontWeight: 600 }}>4.8/5 from 800+ reviews</span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                    <span>✓ 2,400+ students already enrolled</span>
                                    <span>✓ 7-day money-back guarantee</span>
                                    <span>✓ EMI options from ₹2,500/month</span>
                                </div>
                            </div>
                            <div className="card">
                                <h3 style={{ marginBottom: 16 }}>What happens next</h3>
                                {[
                                    { n: '1', t: 'You submit the form', d: 'We receive it immediately' },
                                    { n: '2', t: 'A counsellor calls you', d: 'Within 4 hours on weekdays' },
                                    { n: '3', t: 'You decide', d: 'No pressure, no countdown timers, no fake urgency' },
                                ].map(s => (
                                    <div key={s.n} style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--coral-light)', color: 'var(--red-coral)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>{s.n}</div>
                                        <div><strong style={{ fontSize: '0.9rem' }}>{s.t}</strong><p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{s.d}</p></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
