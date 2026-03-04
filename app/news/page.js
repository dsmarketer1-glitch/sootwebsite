'use client';
import { useState } from 'react';

export default function NewsPage() {
    const [category, setCategory] = useState('All');
    const categories = ['All', 'SEO', 'Social Media', 'Paid Ads', 'AI & Tools', 'Indian Market', 'Industry'];

    const articles = [
        { title: 'Google\'s March 2025 Core Update: What Changed and What to Do Now', excerpt: 'The latest core update is hitting content sites hard. Here\'s what we know so far and three steps you should take this week.', cat: 'SEO', author: 'SOOT Editorial', date: 'Mar 2, 2025', read: '5 min', featured: true },
        { title: 'Instagram\'s New Algorithm: Reach Is Back for Small Creators', excerpt: 'Meta confirmed changes that boost reach for accounts under 10K followers. Here\'s how to leverage it.', cat: 'Social Media', author: 'Riya Sharma', date: 'Mar 1, 2025', read: '4 min', featured: false },
        { title: 'Claude 3.5 Opus vs GPT-5: Which One Should Marketers Use?', excerpt: 'We tested both on real marketing tasks — ad copy, SEO briefs, email sequences. The results surprised us.', cat: 'AI & Tools', author: 'SOOT Research', date: 'Feb 28, 2025', read: '8 min', featured: false },
        { title: 'Meta Ads CPM Drops 15% in Indian Market — February Report', excerpt: 'Good news for advertisers: Meta\'s auction is getting cheaper in India. But there\'s a catch for certain industries.', cat: 'Paid Ads', author: 'Arjun Nair', date: 'Feb 27, 2025', read: '6 min' },
        { title: 'D2C Brands Are Ditching Performance Marketing — Here\'s Why', excerpt: 'Several Indian D2C brands cut paid acquisition budgets by 40% and saw revenue grow. The secret? Community.', cat: 'Indian Market', author: 'SOOT Editorial', date: 'Feb 25, 2025', read: '7 min' },
        { title: 'The Rise of AI-Native Agencies in India', excerpt: 'A new wave of 2-3 person agencies are outperforming 50-person teams using AI tools effectively.', cat: 'Industry', author: 'SOOT Research', date: 'Feb 24, 2025', read: '5 min' },
        { title: 'How to Build a ₹1L/month Freelance SEO Business', excerpt: 'A step-by-step breakdown from three SOOT alumni who hit six-figure months within a year of graduating.', cat: 'SEO', author: 'SOOT Alumni Desk', date: 'Feb 22, 2025', read: '10 min' },
        { title: 'YouTube Shorts vs Instagram Reels: Data from 500 Indian Creators', excerpt: 'We analyzed 500 creators posting the same content on both platforms. The numbers tell an interesting story.', cat: 'Social Media', author: 'Tanvi Iyer', date: 'Feb 20, 2025', read: '6 min' },
    ];

    const filtered = category === 'All' ? articles : articles.filter(a => a.cat === category);

    return (
        <>
            <section className="hero section-gray">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-display)' }}>What&apos;s happening in digital marketing. Right now.</h1>
                    <p className="section-subtitle" style={{ margin: '12px auto 0', maxWidth: 580 }}>No PR fluff. No paid placements. Just the updates that actually change how you work.</p>
                </div>
            </section>

            <section className="section section-white" style={{ paddingTop: 24 }}>
                <div className="container">
                    <div className="tabs" style={{ marginBottom: 32 }}>
                        {categories.map(c => (
                            <button key={c} className={`tab-btn ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
                        ))}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 32 }}>
                        {filtered.length > 0 && (
                            <div className="card news-card news-featured fade-up" style={{ padding: 0, overflow: 'hidden' }}>
                                <div className="news-img" style={{ height: 320, background: 'linear-gradient(135deg, var(--warm), var(--coral-light))' }}>
                                    <span style={{ fontSize: '3rem' }}>📰</span>
                                </div>
                                <div className="news-body">
                                    <span className="pill pill-coral">{filtered[0].cat}</span>
                                    <h3 style={{ fontSize: '1.3rem', margin: '12px 0 8px' }}>{filtered[0].title}</h3>
                                    <p>{filtered[0].excerpt}</p>
                                    <div className="news-meta">{filtered[0].author} · {filtered[0].date} · {filtered[0].read} read</div>
                                </div>
                            </div>
                        )}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {filtered.slice(1, 3).map((a, i) => (
                                <div key={i} className="card news-card fade-up" style={{ padding: 0, overflow: 'hidden' }}>
                                    <div className="news-img" style={{ height: 140, background: 'linear-gradient(135deg, var(--gray), var(--border))' }}>
                                        <span style={{ fontSize: '2rem' }}>📝</span>
                                    </div>
                                    <div className="news-body" style={{ padding: 16 }}>
                                        <span className="pill pill-coral" style={{ fontSize: '0.7rem', padding: '3px 10px' }}>{a.cat}</span>
                                        <h3 style={{ fontSize: '0.95rem', margin: '8px 0 4px' }}>{a.title}</h3>
                                        <div className="news-meta">{a.date} · {a.read}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid-3">
                        {filtered.slice(3).map((a, i) => (
                            <div key={i} className="card news-card fade-up" style={{ padding: 0, overflow: 'hidden' }}>
                                <div className="news-img" style={{ background: 'linear-gradient(135deg, var(--gray), var(--border))' }}>
                                    <span style={{ fontSize: '2rem' }}>📝</span>
                                </div>
                                <div className="news-body" style={{ padding: 16 }}>
                                    <span className="pill pill-coral" style={{ fontSize: '0.7rem', padding: '3px 10px' }}>{a.cat}</span>
                                    <h3 style={{ margin: '8px 0 4px' }}>{a.title}</h3>
                                    <p>{a.excerpt}</p>
                                    <div className="news-meta">{a.author} · {a.date} · {a.read}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-dark" style={{ padding: '56px 0' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ color: '#fff', fontFamily: 'var(--font-display)', marginBottom: 8 }}>The 5-minute Tuesday brief.</h2>
                    <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 24 }}>5 things that matter in digital marketing this week. 12,000+ marketers already read it.</p>
                    <div className="newsletter-form" style={{ margin: '0 auto' }}>
                        <input type="email" placeholder="Your email address" />
                        <button className="btn btn-primary">Subscribe →</button>
                    </div>
                    <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', marginTop: 12 }}>No spam. Unsubscribe anytime.</p>
                </div>
            </section>
        </>
    );
}
