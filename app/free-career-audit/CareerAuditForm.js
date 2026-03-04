'use client';

export default function CareerAuditForm() {
    const timeSlots = ['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'];

    return (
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
    );
}
