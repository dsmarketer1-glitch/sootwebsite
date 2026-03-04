'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollAnimator() {
    const pathname = usePathname();

    useEffect(() => {
        // Mark the body as JS-ready so fade-up elements get their hidden state
        document.body.classList.add('js-ready');

        // Small delay to ensure new page DOM is ready after navigation
        const timeout = setTimeout(() => {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                        }
                    });
                },
                { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
            );

            document.querySelectorAll('.fade-up:not(.visible)').forEach((el) => observer.observe(el));

            return () => observer.disconnect();
        }, 80);

        return () => clearTimeout(timeout);
    }, [pathname]); // Re-run observer on every route change

    return null;
}
