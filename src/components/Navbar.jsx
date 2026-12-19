import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const NAV_LINKS = [
    { label: "Work", href: "/work" },
    { label: "About Me", href: "/aboutme" },
    
];

export default function Navbar({
    brandName = "Yash Goswami",
    ctaLabel = "Let's talk",
    ctaHref = "/contact",
    onCtaClick,
}) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        // fixed (not sticky) => the bar floats over the page, so nothing
        // (like the white body background) shows above or behind it.
        <header className="fixed inset-x-0 top-4 z-50 px-3 sm:px-6">
            <div className="mx-auto max-w-6xl">
                <nav
                    aria-label="Primary"
                    className={`flex h-16 items-center justify-between rounded-[26px] border px-5 text-[#ecebe6] backdrop-blur-xl transition-all duration-300 sm:h-[72px] sm:px-8 ${scrolled
                            ? "border-white/20 bg-[#161614]/85 shadow-[0_18px_50px_rgba(0,0,0,0.7)]"
                            : "border-white/10 bg-[#161614]/55 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
                        }`}
                >
                    {/* Brand Wordmark */}
                    <NavLink
                        to="/"
                        className="font-serif text-2xl tracking-[-0.02em] text-[#f3f2ed] transition-opacity hover:opacity-85 sm:text-[30px]"
                    >
                        {brandName}
                    </NavLink>

                    {/* Desktop Navigation + CTA */}
                    <div className="hidden items-center gap-7 md:flex lg:gap-9">
                        <ul className="flex items-center gap-6 lg:gap-8">
                            {NAV_LINKS.map((item) => (
                                <li key={item.href}>
                                    <NavLink
                                        to={item.href}
                                        className="text-sm font-normal tracking-[0.01em] text-[#c7c6c1] transition-colors duration-200 hover:text-white"
                                    >
                                        {item.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>

                        <NavLink
                            to={ctaHref}
                            onClick={onCtaClick}
                            className="group inline-flex h-11 items-center gap-6 rounded-[16px] border border-white/15 bg-[#262624] px-5 text-sm font-normal text-[#f3f2ed] transition-all duration-200 hover:border-white/30 hover:bg-[#30302d]"
                        >
                            <span>{ctaLabel}</span>
                            <ArrowUpRightIcon className="h-4 w-4 text-[#d4d3ce] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </NavLink>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        aria-expanded={menuOpen}
                        aria-label="Toggle navigation menu"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#242422] text-[#ecebe6] transition hover:bg-[#2f2f2c] md:hidden"
                    >
                        {menuOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </nav>

                {/* Mobile Dropdown */}
                {menuOpen && (
                    <div className="mt-2 rounded-[22px] border border-white/15 bg-[#161614]/95 p-4 text-[#ecebe6] shadow-2xl backdrop-blur-md md:hidden">
                        <ul className="flex flex-col gap-1">
                            {NAV_LINKS.map((item) => (
                                <li key={item.href}>
                                    <NavLink
                                        to={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="block rounded-xl px-3 py-2.5 text-sm text-[#d0cfca] transition hover:bg-white/5 hover:text-white"
                                    >
                                        {item.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                        <a
                            href={ctaHref}
                            onClick={(e) => {
                                setMenuOpen(false);
                                onCtaClick?.(e);
                            }}
                            className="mt-3 flex h-11 w-full items-center justify-between rounded-[14px] border border-white/15 bg-[#262624] px-4 text-sm text-[#f3f2ed] transition hover:bg-[#30302d]"
                        >
                            <span>{ctaLabel}</span>
                            <ArrowUpRightIcon className="h-4 w-4" />
                        </a>
                    </div>
                )}
            </div>
        </header>
    );
}

function ArrowUpRightIcon({ className = "h-4 w-4" }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <path d="M7 17L17 7" />
            <path d="M7 7h10v10" />
        </svg>
    );
}

function MenuIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="h-5 w-5"
            aria-hidden="true"
        >
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
        </svg>
    );
}

function CloseIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="h-5 w-5"
            aria-hidden="true"
        >
            <path d="M6 6l12 12" />
            <path d="M18 6L6 18" />
        </svg>
    );
}