'use client';
import { useState } from 'react';

export default function ContactPage() {
    const [openFaq, setOpenFaq] = useState(null);
    const faqs = [
        { q: 'How are live classes conducted?', a: 'Via Zoom or Google Meet, 3 times per week. All sessions are recorded and uploaded to your student dashboard within 2 hours of the class ending.' },
        { q: 'Do I need prior experience in marketing?', a: 'No. The Pro Program starts from absolute fundamentals. Sprint and certification courses assume basic digital literacy only.' },
        { q: 'What happens if I miss a class?', a: 'Every class is recorded and available in your dashboard. You can also attend the same session in the next batch for live interaction — at no extra charge.' },
        { q: 'Is placement guaranteed?', a: 'We deliberately don\'t use the word "guaranteed" because it\'s dishonest. What we do provide: 6 months of active placement support, resume and LinkedIn reviews, mock interviews, cold outreach help, and direct introductions to 120+ hiring companies. 94% of students who engage are placed within 90 days.' },
        { q: 'Can I pay in instalments?', a: 'Yes. EMI starting from ₹2,500/month for the Pro Program. Zero-cost EMI available on select credit cards. Ask our counsellor for current offers.' },
        { q: 'Do you offer corporate or team training?', a: 'Yes — custom programs for teams of 5 or more, tailored to your company\'s tools and goals. Write to corporate@schoolofoddthinkers.com' },
        { q: 'What is your refund policy?', a: 'Full refund if requested within 7 days of your course start date, no questions asked.' },
    ];

    return (
        <>
            <section className="hero section-gray">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-display)' }}>Talk to a human, not a bot.</h1>
                    <p className="section-subtitle" style={{ margin: '12px auto 0', maxWidth: 540 }}>Every inquiry is responded to within 4 hours on weekdays. No automated replies, no runaround.</p>
                </div>
            </section>

            <section className="section section-white">
                <div className="container">
                    <div className="grid-3 fade-up" style={{ marginBottom: 48 }}>
                        {[
                            { icon: '💬', label: 'WhatsApp (fastest)', detail: '+91 98765 43210', sub: 'Response time: Under 1 hour', color: '#25D366' },
                            { icon: '✉️', label: 'Email', detail: 'hello@schoolofoddthinkers.com', sub: 'Response time: Within 4 hours', color: 'var(--red-coral)' },
                            { icon: '📍', label: 'Office Visit', detail: 'Koramangala, Bangalore, India', sub: 'Mon–Sat, 9 AM–7 PM IST', color: 'var(--dark)' },
                        ].map((c, i) => (
                            <div key={i} className="card" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{c.icon}</div>
                                <h3 style={{ marginBottom: 4 }}>{c.label}</h3>
                                <p style={{ fontWeight: 600, color: c.color, fontSize: '0.9rem', marginBottom: 4 }}>{c.detail}</p>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{c.sub}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid-2" style={{ alignItems: 'flex-start' }}>
                        <div className="fade-up">
                            <h2 style={{ marginBottom: 24 }}>Send us a message</h2>
                            <form onSubmit={e => e.preventDefault()}>
                                <div className="form-group"><label>Full Name *</label><input type="text" placeholder="Your name" required /></div>
                                <div className="form-group"><label>Email Address *</label><input type="email" placeholder="you@email.com" required /></div>
                                <div className="form-group"><label>Phone Number *</label><input type="tel" placeholder="+91 XXXXX XXXXX" required /></div>
                                <div className="form-group">
                                    <label>I&apos;m enquiring about</label>
                                    <select><option>3-Month Pro Program</option><option>1-Month Sprint</option><option>2-Week Certification</option><option>Corporate Training</option><option>Partnership</option><option>Media/Press</option><option>Something Else</option></select>
                                </div>
                                <div className="form-group"><label>Your Message</label><textarea placeholder="Tell us what you need..." /></div>
                                <div className="form-group">
                                    <label>Best time to reach you</label>
                                    <select><option>Morning 9–12</option><option>Afternoon 12–4</option><option>Evening 4–8</option></select>
                                </div>
                                <button type="submit" className="btn btn-primary btn-full">Send Message →</button>
                                <p style={{ textAlign: 'center', marginTop: 12, fontSize: '0.82rem', color: 'var(--text-muted)' }}>No sales pressure. No follow-up spam. One conversation — that&apos;s it.</p>
                            </form>
                        </div>

                        <div className="fade-up">
                            <h2 style={{ marginBottom: 24 }}>Frequently asked questions</h2>
                            {faqs.map((faq, i) => (
                                <div key={i} className="faq-item">
                                    <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                                        {faq.q} <span className="icon" style={{ transform: openFaq === i ? 'rotate(45deg)' : '' }}>+</span>
                                    </button>
                                    <div className={`faq-answer ${openFaq === i ? 'open' : ''}`}><p>{faq.a}</p></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
