import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <img src="/soot-logo.png" alt="SOOT" className="footer-logo" />
                        <p><em>&quot;We don&apos;t train followers. We build thinkers.&quot;</em></p>
                        <div className="footer-social">
                            <a href="#" aria-label="Instagram">📷</a>
                            <a href="#" aria-label="LinkedIn">💼</a>
                            <a href="#" aria-label="YouTube">▶️</a>
                            <a href="#" aria-label="WhatsApp">💬</a>
                        </div>
                    </div>
                    <div className="footer-col">
                        <h4>Courses</h4>
                        <Link href="/courses">Pro Program</Link>
                        <Link href="/courses">SEO Sprint</Link>
                        <Link href="/courses">Social Sprint</Link>
                        <Link href="/courses">Paid Ads Sprint</Link>
                        <Link href="/courses">All Certifications</Link>
                    </div>
                    <div className="footer-col">
                        <h4>Company</h4>
                        <Link href="/about">About</Link>
                        <Link href="/about">Our Team</Link>
                        <Link href="/jobs">Jobs Board</Link>
                        <Link href="/news">News</Link>
                        <Link href="/contact">Press</Link>
                    </div>
                    <div className="footer-col">
                        <h4>Support</h4>
                        <Link href="/contact">Contact Us</Link>
                        <Link href="/contact">FAQ</Link>
                        <Link href="#">Refund Policy</Link>
                        <Link href="#">Privacy Policy</Link>
                        <Link href="#">Terms</Link>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© 2025 School of Odd Thinkers. All rights reserved.</span>
                    <span>Made in India 🇮🇳</span>
                </div>
            </div>
        </footer>
    );
}
