const FOOTER_LINKS = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Content", href: "#content" },
    { label: "Contact", href: "#contact" },
];

export default function Footer({
    brandName = "Yash Goswami",
    tagline = "Music from the heart, content for the soul.",
}) {
    const year = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden border-t border-white/10 bg-[#0b0b0a] text-[#ecebe6]">
            {/* Warm glow along the top edge to tie into the hero */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e06d2b]/50 to-transparent"
            />

            <div className="mx-auto max-w-6xl px-6 pb-8 pt-14">
                <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                    {/* Brand */}
                    <div className="max-w-sm">
                        <a
                            href="#top"
                            className="font-serif text-3xl tracking-[-0.02em] text-[#f3f2ed]"
                        >
                            {brandName}
                        </a>
                        <p className="mt-3 text-sm leading-relaxed text-[#a8a7a2]">
                            {tagline}
                        </p>
                    </div>

                    {/* Links */}
                    <nav aria-label="Footer" className="flex flex-col gap-3">
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#77766f]">
                            Explore
                        </span>
                        <ul className="flex flex-wrap gap-x-8 gap-y-2 md:flex-col md:gap-y-2.5">
                            {FOOTER_LINKS.map((item) => (
                                <li key={item.href}>
                                    <a
                                        href={item.href}
                                        className="text-sm text-[#c7c6c1] transition-colors hover:text-white"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Back to top */}
                    <a
                        href="#top"
                        className="group inline-flex h-11 w-fit items-center gap-4 rounded-full border border-white/15 bg-[#161614] px-5 text-sm text-[#f3f2ed] transition hover:border-white/30 hover:bg-[#1f1f1d]"
                    >
                        <span>Back to top</span>
                        <span
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover:-translate-y-0.5"
                        >
                            ↑
                        </span>
                    </a>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#8b8a85] sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {year} Nayan &amp; Yash. All rights reserved.
                    </p>
                    <p>
                        Made with{" "}
                        <span role="img" aria-label="love" className="text-[#e06d2b]">
                            ♥
                        </span>{" "}
                        by Nayan Suva
                    </p>
                </div>
            </div>
        </footer>
    );
}