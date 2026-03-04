'use client';

export default function RegisterForm() {
    return (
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
    );
}
