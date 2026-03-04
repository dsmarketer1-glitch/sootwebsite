'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '/courses', label: 'Courses' },
    { href: '/resources', label: 'Resources' },
    { href: '/jobs', label: 'Jobs' },
    { href: '/news', label: 'News' },
    { href: '/about', label: 'About' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link href="/" className="navbar-logo">
            <img src="/soot-logo.png" alt="School of Odd Thinkers" />
          </Link>
          <div className="navbar-links">
            {links.map(l => (
              <Link key={l.href} href={l.href} className={pathname === l.href ? 'active' : ''}>{l.label}</Link>
            ))}
          </div>
          <div className="navbar-actions">
            <Link href="/free-career-audit" className="btn btn-ghost">Free Career Audit</Link>
            <Link href="/register" className="btn btn-primary">Enroll Now →</Link>
          </div>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {links.map(l => (
          <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</Link>
        ))}
        <Link href="/free-career-audit" onClick={() => setMenuOpen(false)}>Free Career Audit</Link>
        <Link href="/register" className="btn btn-primary btn-full" onClick={() => setMenuOpen(false)}>Enroll Now →</Link>
      </div>
    </>
  );
}
