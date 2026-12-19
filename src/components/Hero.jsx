export default function Hero({
    portraitSrc = "src/assets/images/portrait.png",
    // Tune this to move the face up/down inside the frame.
    // "50% 0%" = show the top of the photo, "50% 100%" = show the bottom.
    portraitPosition = "50% 35%",
    eyebrow = "Content Creator",
    locationNote = "BASED IN INDIA · Gujarat",
    kicker = "Music from the heart, content for the soul.",
    firstName = "Yash",
    lastName = "Goswami",
    subtitle = "Singer · Musician · Instrumentalist",
}) {
    return (
        <section
            id="top"
            className="relative min-h-screen overflow-hidden bg-[#070707] text-[#f3f2ed]"
        >
            {/* Subtle vertical editorial grid lines */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 mx-auto grid max-w-6xl grid-cols-4"
            >
                <div className="border-x border-white/[0.05]" />
                <div className="border-r border-white/[0.05]" />
                <div className="border-r border-white/[0.05]" />
                <div className="border-r border-white/[0.05]" />
            </div>

            {/* Background Portrait Layer: fills the whole hero */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10"
            >
                <img
                    src={portraitSrc}
                    alt=""
                    style={{ objectPosition: portraitPosition }}
                    className="h-full w-full object-cover grayscale contrast-110 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_42%,#000_55%,transparent_100%)]"
                />

                {/* Warm rim-light glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(217,119,6,0.14),transparent_62%)]" />

                {/* Top fade so the floating navbar stays readable */}
                <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#070707] via-[#070707]/60 to-transparent" />

                {/* Bottom fade ONLY on the lower part, so the face stays clear */}
                <div className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#070707] via-[#070707]/75 to-transparent" />
            </div>

            {/* Foreground Text Layer (pt-28 clears the fixed navbar) */}
            <div className="relative z-20 mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-6 pb-12 pt-28">
                {/* Top micro-metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.22em] text-[#c7c6c1] uppercase">
                    <div className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#e06d2b]" />
                        <span>{eyebrow}</span>
                    </div>
                    <span>{locationNote}</span>
                </div>

                {/* Lower Editorial Stack */}
                <div className="mt-auto flex flex-col items-center text-center">
                    <p className="mb-3 text-[11px] tracking-[0.28em] text-[#d4d3ce] uppercase">
                        {kicker}
                    </p>

                    <h1 className="font-serif text-6xl leading-[0.95] tracking-[-0.02em] text-[#f5f4ef] drop-shadow-[0_2px_24px_rgba(0,0,0,0.6)] sm:text-8xl md:text-[104px]">
                        <span>{firstName} </span>
                        <span className="font-normal italic">{lastName}</span>
                    </h1>

                    <p className="mt-5 max-w-md text-sm leading-relaxed text-[#d4d3ce] sm:text-base">
                        {subtitle}
                    </p>

                    {/* Bottom Actions */}
                    <div className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-6">
                        <a
                            href="#work"
                            className="inline-flex h-12 items-center gap-5 rounded-full border border-white/15 bg-[#141413]/90 px-6 text-sm text-[#f3f2ed] backdrop-blur-sm transition hover:border-white/30 hover:bg-[#1e1e1c]"
                        >
                            <span>Explore my work</span>
                            <span aria-hidden="true">↓</span>
                        </a>

                        <a
                            href="#contact"
                            className="inline-flex h-12 items-center gap-3 border-b border-white/30 px-1 text-sm text-[#e6e5e0] transition hover:border-white"
                        >
                            <span>Start a conversation</span>
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}