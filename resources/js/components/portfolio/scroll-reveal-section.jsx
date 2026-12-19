import { useEffect, useRef, useState } from 'react';

export function ScrollRevealSection({
    sectionId,
    ready = true,
    forced = false,
    skeleton,
    children,
}) {
    const sentinelRef = useRef(null);
    const [inView, setInView] = useState(
        () => typeof IntersectionObserver === 'undefined',
    );
    const [hydrated, setHydrated] = useState(
        () => typeof IntersectionObserver === 'undefined',
    );

    const activeInView = forced || inView;
    const isHydrated = forced || hydrated;

    useEffect(() => {
        if (activeInView || typeof IntersectionObserver === 'undefined') {
            return;
        }

        const node = sentinelRef.current;
        if (!node) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setInView(true);
                        observer.disconnect();
                        break;
                    }
                }
            },
            {
                rootMargin: '0px 0px -48px 0px',
                threshold: 0.02,
            },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [activeInView]);

    useEffect(() => {
        if (!ready || !activeInView || isHydrated) {
            return;
        }

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const timer = window.setTimeout(
            () => {
                setHydrated(true);
            },
            prefersReduced ? 0 : 180,
        );

        return () => window.clearTimeout(timer);
    }, [ready, activeInView, isHydrated]);

    if (!ready || !isHydrated) {
        return (
            <div
                ref={sentinelRef}
                id={sectionId}
                data-scroll-state={activeInView ? 'loading' : 'waiting'}
                className="transition-opacity duration-300"
            >
                {skeleton}
            </div>
        );
    }

    return <div className="section-scroll-reveal">{children}</div>;
}
