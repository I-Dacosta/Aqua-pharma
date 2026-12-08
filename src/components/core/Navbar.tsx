"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { LanguageSwitcher } from "@/components/core/LanguageSwitcher";
import { MobileMenu } from "@/components/core/MobileMenu";
import { EDGE_WIDE } from "@/lib/edge-wide";
import { useSiteLocale } from "@/components/core/SiteLocaleProvider";
import { AquaPharmaCircleMark } from "@/components/ui/AquaPharmaCircleMark";
import { AquaPharmaWordmark } from "@/components/ui/AquaPharmaWordmark";
import { NavDropdownPanel } from "@/components/core/NavDropdownPanel";
import { navDropdownId } from "@/components/core/nav-ids";
import type { NavigationSection } from "@/i18n/site-content";

const submenuLabel = { en: "submenu", es: "submenú", no: "undermeny" } as const;

function PrimaryNavigation({
    sections,
    activeKey,
    onActivate,
    onToggle,
}: {
    sections: NavigationSection[];
    activeKey: string | null;
    onActivate: (key: string) => void;
    onToggle: (key: string, trigger: HTMLButtonElement) => void;
}) {
    const { locale } = useSiteLocale();
    return (
        <div className="hidden flex-1 items-center justify-end pl-8 pr-10 xl:flex">
            <ul className="flex items-center gap-1 text-current">
                {sections.map((section) => (
                    <li key={section.key} className="flex items-center" onMouseEnter={() => onActivate(section.key)}>
                        <Link
                            href={section.href}
                            className={`inline-flex min-h-10 items-center whitespace-nowrap rounded-full pl-4 pr-1 text-[0.975rem] font-light leading-none tracking-[0.06em] transition-[background-color,color,opacity] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${activeKey === section.key ? "bg-(--brand-blue) text-white" : activeKey ? "opacity-55" : ""}`}
                        >
                            {section.title}
                        </Link>
                        <button
                            type="button"
                            data-nav-trigger={section.key}
                            aria-expanded={activeKey === section.key}
                            aria-controls={activeKey === section.key ? navDropdownId : undefined}
                            aria-label={`${section.title} ${submenuLabel[locale]}`}
                            onClick={(event) => onToggle(section.key, event.currentTarget)}
                            className="-ml-1 inline-flex size-8 items-center justify-center rounded-full opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-current"
                        >
                            <svg aria-hidden="true" viewBox="0 0 12 12" className={`size-3 transition-transform duration-200 motion-reduce:transition-none ${activeKey === section.key ? "rotate-180" : ""}`}><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

const focusableSelector = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function Navbar() {
    const { content } = useSiteLocale();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeKey, setActiveKey] = useState<string | null>(null);
    const [shownKey, setShownKey] = useState<string | null>(null);
    const mobileMenuRef = useRef<HTMLDivElement>(null);
    const burgerTopRef = useRef<HTMLSpanElement>(null);
    const burgerMiddleRef = useRef<HTMLSpanElement>(null);
    const burgerBottomRef = useRef<HTMLSpanElement>(null);
    const navbarRef = useRef<HTMLElement>(null);
    const burgerRef = useRef<HTMLButtonElement>(null);
    const focusPanelOnOpen = useRef(false);
    const wasMenuOpen = useRef(false);

    useEffect(() => {
        const navbar = navbarRef.current;
        if (!navbar) return;
        const updateHeight = () => document.documentElement.style.setProperty("--navbar-height", `${navbar.getBoundingClientRect().height}px`);
        updateHeight();
        const observer = new ResizeObserver(updateHeight);
        observer.observe(navbar);
        return () => { observer.disconnect(); document.documentElement.style.removeProperty("--navbar-height"); };
    }, []);

    const activateSection = (key: string) => {
        cancelClose();
        setActiveKey(key);
        setShownKey(key);
    };

    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const cancelClose = () => {
        if (closeTimer.current) {
            clearTimeout(closeTimer.current);
            closeTimer.current = null;
        }
    };

    const closeDropdown = () => {
        cancelClose();
        setActiveKey(null);
    };

    const scheduleClose = () => {
        cancelClose();
        closeTimer.current = setTimeout(() => setActiveKey(null), 120);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    // Desktop dropdown opened from the keyboard: toggle, then move focus into the panel.
    const toggleDropdown = (key: string, trigger: HTMLButtonElement) => {
        trigger.focus({ preventScroll: true });
        if (activeKey === key) { closeDropdown(); return; }
        focusPanelOnOpen.current = true;
        activateSection(key);
    };

    // After the panel has rendered open, move keyboard focus to its first link.
    useEffect(() => {
        if (!activeKey || !focusPanelOnOpen.current) return;
        focusPanelOnOpen.current = false;
        document.getElementById(navDropdownId)?.querySelector<HTMLElement>("a[href]")?.focus();
    }, [activeKey, shownKey]);

    // Mega-menu dialog: focus the first link on open, trap Tab, close on Escape, return focus to the burger.
    useEffect(() => {
        if (!mobileMenuOpen) {
            if (wasMenuOpen.current) burgerRef.current?.focus();
            wasMenuOpen.current = false;
            return;
        }
        wasMenuOpen.current = true;
        // useGSAP (a layout effect) has already made the menu visible, so it can take focus now.
        mobileMenuRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") { event.preventDefault(); setMobileMenuOpen(false); return; }
            if (event.key !== "Tab" || !mobileMenuRef.current) return;
            const items = [burgerRef.current, ...mobileMenuRef.current.querySelectorAll<HTMLElement>(focusableSelector)].filter((el): el is HTMLElement => Boolean(el) && el!.offsetParent !== null);
            if (!items.length) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
            else if (!items.includes(document.activeElement as HTMLElement)) { event.preventDefault(); first.focus(); }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [mobileMenuOpen]);

    useEffect(() => {
        document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileMenuOpen]);

    useGSAP(() => {
        if (!mobileMenuRef.current || !burgerTopRef.current || !burgerMiddleRef.current || !burgerBottomRef.current) {
            return;
        }

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const timeline = gsap.timeline({ defaults: { duration: reduceMotion ? 0 : 0.35, ease: "power3.out" } });

        if (mobileMenuOpen) {
            gsap.set(mobileMenuRef.current, { pointerEvents: "auto", visibility: "visible" });

            timeline
                .to(mobileMenuRef.current, { autoAlpha: 1, x: 0 }, 0)
                .to(burgerTopRef.current, { rotate: 45, y: 5.5 }, 0)
                .to(burgerMiddleRef.current, { autoAlpha: 0, scaleX: 0.4 }, 0)
                .to(burgerBottomRef.current, { rotate: -45, y: -5.5 }, 0);

            return;
        }

        timeline
            .to(burgerTopRef.current, { rotate: 0, y: 0 }, 0)
            .to(burgerMiddleRef.current, { autoAlpha: 1, scaleX: 1 }, 0)
            .to(burgerBottomRef.current, { rotate: 0, y: 0 }, 0)
            .to(mobileMenuRef.current, {
                autoAlpha: 0,
                x: reduceMotion ? 0 : "100%",
                onComplete: () => {
                    gsap.set(mobileMenuRef.current, { pointerEvents: "none" });
                }
            }, 0);
    }, { dependencies: [mobileMenuOpen] });

    return (
        <>
            <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[4px] focus:bg-white focus:px-4 focus:py-2 focus:text-(--brand-blue) focus:shadow-lg">
                {content.nav.skipToContent}
            </a>
            <nav
                ref={navbarRef}
                className="fixed inset-x-0 top-0 z-50 bg-white px-6 py-3 md:px-12 md:py-4 lg:px-20"
                aria-label={content.nav.primaryLabel}
                onMouseLeave={scheduleClose}
                onMouseEnter={cancelClose}
                onKeyDown={(event) => {
                    if (event.key === "Escape" && activeKey) {
                        const trigger = navbarRef.current?.querySelector<HTMLButtonElement>(`[data-nav-trigger="${activeKey}"]`);
                        closeDropdown();
                        trigger?.focus();
                    }
                }}
                onBlur={(event) => {
                    if (activeKey && !event.currentTarget.contains(event.relatedTarget as Node | null)) closeDropdown();
                }}
            >
                <div
                    className={`${EDGE_WIDE} flex items-center justify-between py-0 text-(--brand-blue)`}
                >
                    <div className="flex min-w-0 items-center" onMouseEnter={closeDropdown}>
                        <Link
                            href="/"
                            aria-label="Aqua Pharma"
                            className="nav-logo-lockup relative block shrink-0 overflow-visible text-current"
                            onClick={closeDropdown}
                        >
                            <span className="nav-logo-wordmark pointer-events-none absolute block">
                                <AquaPharmaWordmark className="h-full w-full" />
                            </span>
                            <span className="nav-corner-mark pointer-events-none absolute block text-current">
                                <AquaPharmaCircleMark className="h-full w-full" />
                            </span>
                        </Link>
                    </div>

                    {mobileMenuOpen ? (
                        <div className="hidden flex-1 xl:block" aria-hidden="true" />
                    ) : (
                        <PrimaryNavigation sections={content.nav.sections} activeKey={activeKey} onActivate={activateSection} onToggle={toggleDropdown} />
                    )}

                    <div className="flex items-center gap-4" onMouseEnter={closeDropdown}>
                        <LanguageSwitcher className="hidden md:block" tone="overlay" />
                        <button
                            ref={burgerRef}
                            type="button"
                            className="group -mr-1.5 flex h-11 w-11 shrink-0 items-center justify-center bg-transparent text-current"
                            onClick={() => {
                                closeDropdown();
                                setMobileMenuOpen((open) => !open);
                            }}
                            aria-haspopup="dialog"
                            aria-controls="site-menu-dialog"
                            aria-expanded={mobileMenuOpen}
                            aria-label={mobileMenuOpen ? content.nav.closeLabel : content.nav.menuLabel}
                        >
                            <span
                                className={`flex h-8 w-8 items-center justify-center transition-[background-color,color,border-radius] duration-300 ${mobileMenuOpen ? "rounded-[6px] bg-(--brand-cyan-light) text-(--brand-blue)" : "rounded-full bg-(--brand-blue)/85 text-white group-hover:bg-(--brand-blue)"}`}
                            >
                                <span className="flex w-[13px] flex-col gap-[3.5px]">
                                    <span ref={burgerTopRef} className="block h-[1.5px] w-full origin-center rounded-full bg-current" />
                                    <span ref={burgerMiddleRef} className="block h-[1.5px] w-full origin-center rounded-full bg-current" />
                                    <span ref={burgerBottomRef} className="block h-[1.5px] w-full origin-center rounded-full bg-current" />
                                </span>
                            </span>
                        </button>
                    </div>
                </div>

                <NavDropdownPanel
                    section={content.nav.sections.find((section) => section.key === shownKey)}
                    open={activeKey !== null && !mobileMenuOpen}
                    onNavigate={closeDropdown}
                />
            </nav>

            <MobileMenu
                overlayRef={mobileMenuRef}
                onClose={closeMobileMenu}
                menuLabel={content.nav.menuLabel}
                closeLabel={content.nav.closeLabel}
                sections={content.nav.sections}
            />
            <span id="main-content" tabIndex={-1} className="block outline-none" />
        </>
    );
}
