import type { RefObject } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type UseMapScrollAnimationsParams = {
    sectionRef: RefObject<HTMLElement | null>;
    isMapReady: boolean;
    applyOverviewCameraRef: RefObject<((animate: boolean) => void) | null>;
    activeIsoRef: RefObject<string | null>;
};

export function useMapScrollAnimations({
    sectionRef,
    isMapReady,
    applyOverviewCameraRef,
    activeIsoRef,
}: UseMapScrollAnimationsParams) {
    useGSAP(() => {
        if (!isMapReady || !sectionRef.current || !applyOverviewCameraRef.current) {
            return;
        }

        const trigger = ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 15%',
            onEnter: () => {
                if (!activeIsoRef.current) {
                    applyOverviewCameraRef.current?.(true);
                }
            },
            onEnterBack: () => {
                if (!activeIsoRef.current) {
                    applyOverviewCameraRef.current?.(true);
                }
            }
        });

        // Subtle parallax on the map frame, only when the visitor allows motion.
        const motion = gsap.matchMedia();
        motion.add('(prefers-reduced-motion: no-preference)', () => {
            gsap.to('.map-section__map-shell', {
                yPercent: -1.5,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                }
            });
        });

        return () => {
            trigger.kill();
            motion.revert();
        };
    }, { dependencies: [isMapReady], scope: sectionRef });
}
