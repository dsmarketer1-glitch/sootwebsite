'use client';
import { useState } from 'react';

const tools = [
    { id: 1, name: 'Salary Progression Calculator', desc: 'Get a realistic 3-year salary roadmap with exact skills needed at each stage.', ai: 'Claude', icon: '💰' },
    { id: 2, name: 'SEO Keyword Research Assistant', desc: 'Get 15–20 keyword ideas with intent, difficulty, and content angles.', ai: 'Gemini', icon: '🔍' },
    { id: 3, name: 'Ad Budget Calculator', desc: 'Get a platform split recommendation with realistic outcome estimates for India.', ai: 'ChatGPT', icon: '📊' },
    { id: 4, name: 'Meta Audience Finder', desc: 'Get 5 detailed Meta Ads audience targeting stacks with ad angles.', ai: 'Claude', icon: '🎯' },
    { id: 5, name: 'Social Media Profile Analyser', desc: 'Get an honest audit with a score and a rewrite for your profile.', ai: 'Gemini', icon: '📱' },
    { id: 6, name: 'Content Calendar Builder', desc: 'Get a complete 30-day content calendar with topics, formats, and captions.', ai: 'ChatGPT', icon: '📅' },
    { id: 7, name: 'Social Media Post Designer', desc: 'Get a ready-to-use image generation prompt plus full caption and hashtags.', ai: 'Claude', icon: '🎨' },
    { id: 8, name: 'Career Path Mapper', desc: 'Get a step-by-step career roadmap tailored to your goals and timeline.', ai: 'Claude', icon: '🗺️' },
    { id: 9, name: 'Competitor Content Analyser', desc: 'Get their estimated content strategy and the gaps you can own.', ai: 'Gemini', icon: '⚔️' },
    { id: 10, name: 'Email Subject Line Generator', desc: 'Get 20 subject lines with psychological triggers and A/B test pairs.', ai: 'ChatGPT', icon: '✉️' },
];

function ToolPanel({ tool, onClose }) {
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        // Collect all form values
        const form = e.target;
        const formData = {};
        const fields = form.querySelectorAll('input, select, textarea');
        fields.forEach((field) => {
            const label = field.closest('.form-group')?.querySelector('label')?.textContent;
            if (label && field.value) {
                formData[label] = field.value;
            }
        });

        try {
            const res = await fetch('/api/tools', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ toolId: tool.id, formData }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Something went wrong');
            }

            setResult(data.result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const formFields = {
        1: [{ l: 'Current Job Title', t: 'text', p: 'e.g. Marketing Intern' }, { l: 'Years of Experience', t: 'number', p: '0-10' }, { l: 'Current Monthly Salary (₹)', t: 'number', p: '25000' }, { l: 'Target City', t: 'select', o: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune', 'Chennai', 'Remote'] }, { l: 'Career Ambition', t: 'textarea', p: 'Where do you want to be in 3 years?' }],
        2: [{ l: 'Business or Blog Topic', t: 'text', p: 'e.g. vegan skincare for women' }, { l: 'Website URL (optional)', t: 'text', p: 'https://' }, { l: 'Target Audience', t: 'text', p: 'Urban working women 25–35' }, { l: 'Content Type', t: 'select', o: ['Blog Post', 'Product Page', 'Landing Page', 'YouTube Script', 'Category Page'] }],
        3: [{ l: 'Monthly Ad Budget (₹)', t: 'number', p: '50000' }, { l: 'Campaign Goal', t: 'select', o: ['Lead Generation', 'E-commerce Sales', 'Website Traffic', 'App Downloads', 'Brand Awareness'] }, { l: 'Industry', t: 'select', o: ['E-commerce', 'EdTech', 'Real Estate', 'Healthcare', 'SaaS', 'Local Business', 'D2C'] }, { l: 'Average Order Value (₹)', t: 'number', p: '1500' }],
        4: [{ l: 'Product/Service Description', t: 'textarea', p: 'Describe your product in 2-3 sentences' }, { l: 'Target Customer', t: 'textarea', p: '25-35 year old urban men who go to the gym' }, { l: 'Campaign Objective', t: 'select', o: ['Lead Generation', 'Online Sales', 'App Installs', 'Brand Awareness'] }],
        5: [{ l: 'Platform', t: 'select', o: ['Instagram', 'LinkedIn', 'X (Twitter)', 'YouTube'] }, { l: 'Your Bio', t: 'textarea', p: 'Paste your profile bio here' }, { l: 'Last 3 Post Captions', t: 'textarea', p: 'Paste your recent captions' }, { l: 'Profile Goal', t: 'select', o: ['Build Personal Brand', 'Grow a Business', 'Get a Job', 'Grow as Creator'] }],
        6: [{ l: 'Brand Name', t: 'text', p: 'Your brand' }, { l: 'Industry/Niche', t: 'text', p: 'e.g. Sustainable fashion' }, { l: 'Content Goal', t: 'select', o: ['Brand Awareness', 'Lead Generation', 'Community', 'Sales', 'Education'] }, { l: 'Posts Per Week', t: 'select', o: ['3', '5', '7', 'Daily'] }, { l: 'Key Topics', t: 'textarea', p: 'Topics you want to cover' }],
        7: [{ l: 'Platform', t: 'select', o: ['Instagram Post', 'Instagram Reel Cover', 'LinkedIn Post', 'YouTube Thumbnail'] }, { l: 'Post Topic', t: 'text', p: 'What is this post about?' }, { l: 'Visual Style', t: 'select', o: ['Bold & Graphic', 'Clean & Minimal', 'Photographic', 'Illustrated'] }, { l: 'Brand Color', t: 'text', p: '#E8394D' }],
        8: [{ l: 'Current Status', t: 'select', o: ['Student', 'Fresh Graduate', 'Working Professional', 'Freelancer', 'Business Owner'] }, { l: 'Target Role', t: 'text', p: 'e.g. Performance Marketer' }, { l: 'Timeline', t: 'select', o: ['3 months', '6 months', '1 year', '2 years'] }, { l: 'Hours/week for learning', t: 'select', o: ['5-10', '10-20', '20+'] }],
        9: [{ l: 'Your Brand Name', t: 'text', p: 'Your brand' }, { l: 'Competitor Names', t: 'text', p: 'Up to 3 competitors' }, { l: 'Industry/Niche', t: 'text', p: 'Your industry' }],
        10: [{ l: 'Campaign Type', t: 'select', o: ['Flash Sale', 'Product Launch', 'Newsletter', 'Re-engagement', 'Welcome', 'Webinar Invite'] }, { l: 'Target Audience', t: 'text', p: 'Who are you emailing?' }, { l: 'Main Offer/Topic', t: 'text', p: 'What is the email about?' }, { l: 'Tone', t: 'select', o: ['Urgent', 'Curious', 'Friendly', 'Bold', 'Formal'] }],
    };

    const fields = formFields[tool.id] || [];

    return (
        <div className="card fade-up" style={{ marginTop: 24, borderLeft: '4px solid var(--red-coral)', animation: 'fadeUp 0.4s ease forwards' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                        <span style={{ fontSize: '1.5rem' }}>{tool.icon}</span>
                        <h3 style={{ fontSize: '1.2rem' }}>{tool.name}</h3>
                    </div>
                    <span className="pill pill-coral" style={{ fontSize: '0.72rem' }}>Powered by {tool.ai}</span>
                </div>
                <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' }}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="grid-2" style={{ gap: 16 }}>
                    {fields.map((f, i) => (
                        <div key={i} className="form-group" style={f.t === 'textarea' ? { gridColumn: '1 / -1' } : {}}>
                            <label>{f.l}</label>
                            {f.t === 'select' ? (
                                <select>{f.o.map(o => <option key={o}>{o}</option>)}</select>
                            ) : f.t === 'textarea' ? (
                                <textarea placeholder={f.p} />
                            ) : (
                                <input type={f.t} placeholder={f.p} />
                            )}
                        </div>
                    ))}
                </div>
                <button type="submit" className="btn btn-primary" style={{ marginTop: 16 }} disabled={loading}>
                    {loading ? `🔄 ${tool.ai} is thinking...` : `Generate Results →`}
                </button>
            </form>
            {error && (
                <div style={{ marginTop: 16, padding: 16, background: '#FFF0F0', borderRadius: 'var(--radius-card)', borderLeft: '4px solid var(--red-coral)', fontSize: '0.9rem', color: 'var(--dark-red)' }}>
                    <strong>Error:</strong> {error}
                </div>
            )}
            {result && (
                <div style={{ marginTop: 24, padding: 24, background: 'var(--warm)', borderRadius: 'var(--radius-card)', whiteSpace: 'pre-wrap', fontSize: '0.9rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                    {result}
                </div>
            )}
        </div>
    );
}

export default function ResourcesPage() {
    const [activeTool, setActiveTool] = useState(null);

    return (
        <>
            <section className="hero section-warm dot-pattern">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-display)' }}>Free tools for marketers who think.</h1>
                    <p className="section-subtitle" style={{ margin: '12px auto 0', maxWidth: 560 }}>No paywalls. No email gates. Just 10 tools powered by Claude, ChatGPT, and Gemini — built to actually help you work.</p>
                </div>
            </section>

            <section className="section section-white">
                <div className="container">
                    <div className="grid-2" style={{ gap: 20 }}>
                        {tools.map((tool) => (
                            <div
                                key={tool.id}
                                className="card fade-up"
                                style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 16, border: activeTool === tool.id ? '2px solid var(--red-coral)' : undefined }}
                                onClick={() => setActiveTool(activeTool === tool.id ? null : tool.id)}
                            >
                                <div style={{ fontSize: '2rem', flexShrink: 0 }}>{tool.icon}</div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '1rem', marginBottom: 4 }}>{tool.name}</h3>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{tool.desc}</p>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                                    <span className="pill pill-coral" style={{ fontSize: '0.7rem' }}>{tool.ai}</span>
                                    <span style={{ fontSize: '1.2rem', color: 'var(--red-coral)' }}>→</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {activeTool && <ToolPanel tool={tools.find(t => t.id === activeTool)} onClose={() => setActiveTool(null)} />}
                </div>
            </section>
        </>
    );
}
