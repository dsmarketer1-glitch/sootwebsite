'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

function Counter({ end, suffix = '' }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (!started) return;
    const duration = 1500;
    const steps = 40;
    const increment = end / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, end]);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.3 });
    const el = document.getElementById(`stat-${end}`);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return <span id={`stat-${end}`}>{count.toLocaleString('en-IN')}{suffix}</span>;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);

  const testimonials = [
    { quote: "I had zero background in marketing. After the 3-month program, I landed a content strategist role at a D2C brand in Mumbai within 3 weeks of graduating.", name: "Priya Mehta", role: "Content Strategist @ Snitch", initials: "PM" },
    { quote: "The paid ads module alone was worth the entire fee. I was running ₹50,000/month campaigns for my client by week 6.", name: "Arjun Nair", role: "Freelance Performance Marketer", initials: "AN" },
    { quote: "The AI tools integration is insane. I now do the work of a 3-person team. My agency's productivity doubled.", name: "Riya Sharma", role: "Founder @ Inkblot Digital", initials: "RS" },
    { quote: "I came for the SEO sprint. I stayed for the community. Two of my batchmates are now my business partners.", name: "Sahil Verma", role: "SEO Consultant", initials: "SV" },
    { quote: "The n8n certification changed my freelance business. I'm selling automation setups as a service. ₹80K last month, part-time.", name: "Tanvi Iyer", role: "Marketing Automation Freelancer", initials: "TI" },
    { quote: "Odd Thinkers doesn't sugarcoat. They told me exactly what jobs I could and couldn't get with my background, then helped me get the one I wanted.", name: "Kartik Joshi", role: "Growth Associate @ Razorpay", initials: "KJ" },
  ];

  const marqueeItems = ['SEO MASTERY', 'SOCIAL MEDIA', 'PAID ADVERTISING', 'AI TOOLS', 'CONTENT CREATION', 'VIDEO EDITING', 'N8N AUTOMATION', 'PHOTOGRAPHY', 'PERSONAL BRANDING', 'ANALYTICS'];

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero section-bg dot-pattern">
        <div className="container">
          <div className="hero-split">
            <div className="hero-content">
              <span className="pill pill-coral-solid" style={{ marginBottom: 20 }}>India&apos;s Most Unconventional Digital Marketing School</span>
              <h1 style={{ fontFamily: 'var(--font-display)' }}>
                Think different.<br />
                <span className="squiggly">Market better.</span><br />
                Get hired.
              </h1>
              <p>Stop watching tutorials and still feeling lost. We teach digital marketing the way it&apos;s actually done — inside agencies, startups, and by freelancers who charge real money for it.</p>
              <div className="hero-actions">
                <Link href="/courses" className="btn btn-primary">Explore All Courses →</Link>
                <Link href="/free-career-audit" className="btn btn-secondary">Book a Free Career Audit</Link>
              </div>
              <div className="hero-rating">
                <span className="stars">★★★★★</span>
                <span>Rated 4.8/5 by 800+ students</span>
              </div>
            </div>
            <div className="hero-visual">
              <img src="/soot-logo.png" alt="SOOT Mascot" className="hero-mascot" />
              <div className="floating-badge badge-1">₹4.2L avg first salary</div>
              <div className="floating-badge badge-2">🟢 94% placement rate</div>
              <div className="floating-badge badge-3">AI-native curriculum</div>
              <div className="floating-badge badge-4">2,400+ students</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <section className="section-coral" style={{ padding: '16px 0' }}>
        <div className="marquee-wrap">
          <div className="marquee-inner">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} style={{ color: '#fff' }}>✦ {item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="section section-white">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item fade-up">
              <div className="stat-number"><Counter end={2400} suffix="+" /></div>
              <div className="stat-label">Students Trained</div>
            </div>
            <div className="stat-item fade-up">
              <div className="stat-number"><Counter end={94} suffix="%" /></div>
              <div className="stat-label">Placement Rate</div>
            </div>
            <div className="stat-item fade-up">
              <div className="stat-number"><Counter end={120} suffix="+" /></div>
              <div className="stat-label">Hiring Partners</div>
            </div>
            <div className="stat-item fade-up">
              <div className="stat-number">₹<Counter end={42} suffix="" /><span style={{ fontSize: '0.6em' }}>.2L</span></div>
              <div className="stat-label">Avg. First Salary</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY US ===== */}
      <section className="section section-warm">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'flex-start' }}>
            <div className="fade-up">
              <div className="section-label">// WHY US</div>
              <h2>Not another course that teaches you to post on Instagram.</h2>
              <p className="section-subtitle">We built Odd Thinkers because we were tired of hiring students who&apos;d done &quot;digital marketing courses&quot; but couldn&apos;t run a real campaign. So we rebuilt everything from scratch.</p>
            </div>
            <div className="grid-2" style={{ gap: 20 }}>
              {[
                { t: 'Curriculum built in agency mode', d: 'Every module mirrors how a real marketing team operates. You work with live dashboards, real tools, and actual briefs.' },
                { t: 'AI is not an add-on here', d: 'ChatGPT, Claude, and Gemini are embedded into your workflow from week one. You graduate as an AI-native marketer.' },
                { t: 'Placement that\'s a process, not a promise', d: 'Resume review, LinkedIn optimisation, mock interviews, cold outreach scripts, and direct connections to hiring managers.' },
                { t: 'Curriculum reviewed every 90 days', d: 'What you learn in January is what companies are hiring for in April. Our trainers are active practitioners.' },
                { t: 'Honest about outcomes', d: 'We tell you what you\'ll earn in your first job, not in your five-year dream. If a course isn\'t right for you, we\'ll say so.' },
                { t: 'Community that lasts beyond the course', d: 'Private Discord, alumni network, weekly live sessions, and guest talks. Your cohort becomes your career network.' },
              ].map((c, i) => (
                <div key={i} className="card fade-up">
                  <h3 style={{ fontSize: '0.98rem', marginBottom: 8 }}>{c.t}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR COURSES ===== */}
      <section className="section section-white">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }} className="fade-up">
            <div className="section-label">// OUR COURSES</div>
            <h2>Learn what companies actually hire for.</h2>
          </div>
          <div className="tabs" style={{ justifyContent: 'center' }}>
            {['Pro Program (3 Months)', 'Sprint Courses (1 Month)', 'Certifications (2 Weeks)'].map((t, i) => (
              <button key={i} className={`tab-btn ${activeTab === i ? 'active' : ''}`} onClick={() => setActiveTab(i)}>{t}</button>
            ))}
          </div>
          {activeTab === 0 && (
            <div className="card fade-up" style={{ padding: 40, borderLeft: '4px solid var(--yellow)' }}>
              <span className="pill pill-yellow" style={{ marginBottom: 16 }}>MOST POPULAR</span>
              <h3 style={{ fontSize: '1.5rem', marginBottom: 12 }}>Digital Marketing Pro Program</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>The complete program — SEO, social, paid ads, content, AI tools, analytics, and real portfolio work. Built for people who want to be genuinely employable on day one of graduation.</p>
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 20, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <span>📅 12 Weeks</span><span>🎥 Live + Recorded</span><span>💰 Starting ₹29,999</span><span>📦 EMI available</span>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
                {['Social Media Manager', 'SEO Specialist', 'Performance Marketer', 'Content Strategist'].map(r => (
                  <span key={r} className="pill pill-coral">{r}</span>
                ))}
              </div>
              <Link href="/courses" className="btn btn-primary">View Full Curriculum →</Link>
            </div>
          )}
          {activeTab === 1 && (
            <div className="grid-3 fade-up">
              {[
                { t: 'SEO Mastery Sprint', d: 'Deep SEO from fundamentals to technical and off-page. Tools: Ahrefs, SEMrush, Screaming Frog, GSC.', fee: '₹9,999' },
                { t: 'Social Media Marketing Sprint', d: 'Platform strategy, content creation, community building, analytics. Tools: Meta Suite, CapCut, Canva.', fee: '₹9,999' },
                { t: 'Paid Advertising Sprint', d: 'Meta Ads + Google Ads, retargeting, budget management, ROAS optimisation. Tools: Meta Ads Manager, Google Ads.', fee: '₹9,999' },
              ].map((c, i) => (
                <div key={i} className="card" style={{ borderTop: '3px solid var(--red-coral)' }}>
                  <h3 style={{ marginBottom: 8 }}>{c.t}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>{c.d}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, color: 'var(--red-coral)' }}>{c.fee}</span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>4 Weeks</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          {activeTab === 2 && (
            <div className="grid-3 fade-up">
              {[
                { t: 'AI Website Builder', fee: '₹4,999' },
                { t: 'AI App Builder', fee: '₹4,999' },
                { t: 'n8n Automation', fee: '₹4,999' },
                { t: 'CapCut for Creators', fee: '₹3,999' },
                { t: 'Photography for Marketing', fee: '₹4,999' },
                { t: 'AI Content & Copywriting', fee: '₹3,999' },
              ].map((c, i) => (
                <div key={i} className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: 12 }}>🎓</div>
                  <h3 style={{ fontSize: '1rem', marginBottom: 8 }}>{c.t}</h3>
                  <span style={{ fontWeight: 700, color: 'var(--red-coral)' }}>{c.fee}</span>
                  <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>2 Weeks</span>
                </div>
              ))}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link href="/courses" className="btn btn-secondary">See All Courses →</Link>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section section-gray">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }} className="fade-up">
            <div className="section-label">// HOW IT WORKS</div>
            <h2>Four steps. Zero confusion.</h2>
          </div>
          <div className="steps-grid fade-up">
            {[
              { n: 1, t: 'Book a Free Career Audit', d: 'Talk to a counsellor for 30 minutes. Understand where you are and what path makes sense.' },
              { n: 2, t: 'Enroll in the Right Program', d: 'Choose the format that fits your timeline — 3 months, 1 month, or 2 weeks.' },
              { n: 3, t: 'Learn by Doing', d: 'Live sessions, real tools, real projects. Your portfolio builds as you study.' },
              { n: 4, t: 'Get Placed', d: 'Resume prep, interviews, and direct introductions to 120+ hiring partners.' },
            ].map(s => (
              <div key={s.n} className="step-item">
                <div className="step-number">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section section-white">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }} className="fade-up">
            <div className="section-label">// STUDENT WINS</div>
            <h2>Real students. Real outcomes.</h2>
          </div>
          <div className="grid-3">
            {testimonials.map((t, i) => (
              <div key={i} className="card testimonial-card fade-up">
                <div className="quote-mark">&ldquo;</div>
                <blockquote>{t.quote}</blockquote>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.initials}</div>
                  <div className="author-info">
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IS THIS FOR YOU? ===== */}
      <section className="section section-warm">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }} className="fade-up">
            <h2>Is this for you?</h2>
          </div>
          <div className="grid-2 fade-up">
            <div className="fit-col yes">
              <h3 style={{ color: 'var(--red-coral)' }}>✓ You belong here if:</h3>
              <ul>
                {['You want to work at a startup, agency, or go freelance', 'You learn better by doing than watching lectures', 'You want AI tools as actual skills, not buzzwords', "You're tired of courses that skip the real-world application", 'You want mentors who are active practitioners, not just teachers'].map((item, i) => (
                  <li key={i}><span style={{ color: 'var(--green)' }}>✓</span> {item}</li>
                ))}
              </ul>
            </div>
            <div className="fit-col no">
              <h3 style={{ color: 'var(--text-muted)' }}>✗ This may not be for you if:</h3>
              <ul>
                {['You want a government-recognized degree or certificate', "You're not ready to practice and build outside of class hours", 'You need a fully offline classroom environment', 'You believe success happens without any effort on your part'].map((item, i) => (
                  <li key={i}><span style={{ color: 'var(--text-muted)' }}>✗</span> {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED IN ===== */}
      <section className="section section-white" style={{ padding: '48px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 28, fontFamily: 'var(--font-mono)' }}>As seen in</p>
          <div className="logo-strip fade-up">
            {['YourStory', 'Inc42', 'ET Education', 'LinkedIn News', 'Josh Talks'].map(l => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA STRIP ===== */}
      <section className="section section-coral" style={{ padding: '56px 0' }}>
        <div className="container">
          <div className="cta-strip">
            <div>
              <h2 style={{ color: '#fff', fontFamily: 'var(--font-display)' }}>Still researching? That&apos;s the problem.</h2>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 8 }}>Every month you delay is a month someone else gets the job you want.</p>
            </div>
            <Link href="/free-career-audit" className="btn btn-white">Book Your Free Career Audit →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
