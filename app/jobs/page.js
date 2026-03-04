'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function JobsPage() {
    const [filter, setFilter] = useState('All Roles');
    const filters = ['All Roles', 'Social Media', 'SEO', 'Paid Ads', 'Content', 'Design', 'Analytics', 'Remote', 'Internship', 'Freelance'];

    const jobs = [
        { title: 'Social Media Manager', company: 'Bewakoof', city: 'Mumbai', type: 'Hybrid', salary: '₹35K–55K/month', cat: 'Social Media', skills: ['Social Media', 'Content', 'Canva'], days: 2, desc: 'Manage organic social channels, create content calendars, and drive engagement across Instagram and LinkedIn.' },
        { title: 'SEO Executive', company: 'Internshala', city: 'Remote', type: 'Remote', salary: '₹25K–40K/month', cat: 'SEO', skills: ['SEO', 'Ahrefs', 'Content'], days: 3, desc: 'Plan and execute SEO campaigns, conduct keyword research, and optimize on-page elements for organic growth.' },
        { title: 'Performance Marketing Intern', company: 'boAt', city: 'Delhi', type: 'In-office', salary: '₹15K–20K/month', cat: 'Paid Ads', skills: ['Meta Ads', 'Google Ads', 'Analytics'], days: 1, desc: 'Assist in managing paid campaigns on Meta and Google. Learn campaign optimization and reporting.' },
        { title: 'Content Strategist', company: 'Zoho Corp', city: 'Chennai', type: 'Hybrid', salary: '₹40K–60K/month', cat: 'Content', skills: ['Content Strategy', 'SEO', 'Copywriting'], days: 5, desc: 'Develop content strategy for product marketing, create editorial calendars, and manage content team.' },
        { title: 'Digital Marketing Executive', company: 'Creative Agency', city: 'Bangalore', type: 'In-office', salary: '₹20K–35K/month', cat: 'All Roles', skills: ['Social Media', 'SEO', 'Content'], days: 4, desc: 'Execute cross-channel digital marketing campaigns including social media, email, and search.' },
        { title: 'Freelance Meta Ads Consultant', company: 'D2C Startup', city: 'Remote', type: 'Freelance', salary: '₹30K–50K/project', cat: 'Freelance', skills: ['Meta Ads', 'ROAS', 'Creative'], days: 2, desc: 'Set up, manage, and optimize Meta ad campaigns for e-commerce brand scaling.' },
        { title: 'Growth Marketer', company: 'Early Stage Startup', city: 'Remote', type: 'Remote', salary: '₹45K–70K/month', cat: 'Analytics', skills: ['Growth', 'Analytics', 'Paid Ads'], days: 6, desc: 'Drive user acquisition and retention through data-driven experiments across multiple channels.' },
        { title: 'Email Marketing Specialist', company: 'EdTech Company', city: 'Hyderabad', type: 'Hybrid', salary: '₹30K–50K/month', cat: 'Content', skills: ['Email', 'Automation', 'Copywriting'], days: 3, desc: 'Design and execute email campaigns, set up automation flows, and optimize for deliverability and engagement.' },
    ];

    const filtered = filter === 'All Roles' ? jobs : jobs.filter(j => j.cat === filter || j.type === filter || j.skills.some(s => s.toLowerCase().includes(filter.toLowerCase())));

    return (
        <>
            <section className="hero section-warm">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-display)' }}>Your next job is already here.</h1>
                    <p className="section-subtitle" style={{ margin: '12px auto 0', maxWidth: 600 }}>Verified, actively hiring roles — curated for marketers at every level. No spam. No ghost listings.</p>
                </div>
            </section>

            <section className="section section-white" style={{ paddingTop: 24 }}>
                <div className="container">
                    <div className="tabs" style={{ marginBottom: 32, position: 'sticky', top: 72, background: '#fff', padding: '16px 0', zIndex: 10 }}>
                        {filters.map(f => (
                            <button key={f} className={`tab-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
                        ))}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {filtered.map((job, i) => (
                            <div key={i} className="card job-card fade-up">
                                <div className="job-info" style={{ flex: 1 }}>
                                    <h3>{job.title}</h3>
                                    <div className="job-meta">{job.company} · {job.city} · {job.type} · Posted {job.days} days ago</div>
                                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 8 }}>{job.desc}</p>
                                    <div className="job-skills">
                                        {job.skills.map(s => <span key={s} className="pill pill-coral">{s}</span>)}
                                    </div>
                                    <div className="job-salary">{job.salary}</div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
                                    <button className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>Apply Now →</button>
                                    <button className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '0.82rem' }}>Save ♡</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-coral" style={{ padding: '56px 0' }}>
                <div className="container">
                    <div className="cta-strip">
                        <div>
                            <h2 style={{ color: '#fff', fontFamily: 'var(--font-display)' }}>Let companies come to you.</h2>
                            <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 8 }}>Upload your resume to the SOOT Talent Pool. 120+ hiring partners actively recruit from here.</p>
                        </div>
                        <button className="btn btn-white">Upload Your Resume →</button>
                    </div>
                </div>
            </section>

            <section className="section section-white" style={{ padding: '48px 0', textAlign: 'center' }}>
                <div className="container">
                    <h3 style={{ marginBottom: 24 }}>120+ companies hire from Odd Thinkers</h3>
                    <div className="logo-strip fade-up">
                        {['Razorpay', 'Swiggy', 'Bewakoof', 'boAt', 'Zerodha', 'Zoho', 'Freshworks', 'Groww', 'Meesho', 'PhonePe', 'CRED', 'Lenskart'].map(l => (
                            <span key={l}>{l}</span>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
