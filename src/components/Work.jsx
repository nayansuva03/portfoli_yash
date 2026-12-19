import { yt_videos } from "../data/yt_videos";
import { insta_reels } from "../data/insta_reels";

function Work() {
    const reels = insta_reels.filter((r) => r.url);

    return (
        <section
            id="work"
            className="relative scroll-mt-24 overflow-hidden bg-[#070707] text-[#f3f2ed]"
        >
            {/* Editorial grid lines, matching the hero */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mx-auto grid max-w-6xl grid-cols-4"
            >
                <div className="border-x border-white/[0.05]" />
                <div className="border-r border-white/[0.05]" />
                <div className="border-r border-white/[0.05]" />
                <div className="border-r border-white/[0.05]" />
            </div>

            <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32">
                {/* Section header */}
                <header className="mb-14 flex flex-col gap-6 sm:mb-20 md:flex-row md:items-end md:justify-between">
                    <div>
                        <div className="mb-4 flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#a8a7a2]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#e06d2b]" />
                            <span>Selected work</span>
                        </div>
                        <h2 className="font-serif text-5xl leading-[0.95] tracking-[-0.02em] sm:text-7xl">
                            Music, <span className="font-normal italic">in motion</span>
                        </h2>
                    </div>
                    <p className="max-w-sm text-sm leading-relaxed text-[#a8a7a2] sm:text-base">
                        Original songs, devotional tracks and short-form moments. Pick
                        something and press play.
                    </p>
                </header>

                {/* YouTube */}
                <SubHeading label="On YouTube" />

                <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {yt_videos.map((video) => (
                        <li key={video.id}>
                            <a
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block"
                            >
                                <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-[#141413]">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#d4d3ce] backdrop-blur-sm">
                                        No. {video.id}
                                    </span>

                                    <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#141413]/80 text-[#f3f2ed] backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:border-white/40 group-hover:bg-[#e06d2b]">
                                        <PlayIcon />
                                    </span>
                                </div>

                                <h3 className="mt-4 line-clamp-2 text-base leading-snug text-[#ecebe6] transition-colors group-hover:text-white">
                                    {video.title}
                                </h3>
                                <span className="mt-2 inline-flex items-center gap-2 border-b border-white/20 pb-0.5 text-xs text-[#a8a7a2] transition group-hover:border-white/60 group-hover:text-white">
                                    Watch on YouTube <span aria-hidden="true">↗</span>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Instagram reels */}
                <div className="mt-24 sm:mt-32">
                    <SubHeading label="On Instagram" />

                    {reels.length > 0 ? (
                        <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
                            {reels.map((reel) => (
                                <li key={reel.id}>
                                    <a
                                        href={reel.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group relative block aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-[#141413]"
                                    >
                                        <img
                                            src={reel.thumbnail}
                                            alt={reel.title || `Reel ${reel.id}`}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                                        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#d4d3ce] backdrop-blur-sm">
                                            Reel {reel.id}
                                        </span>
                                        {reel.title && (
                                            <p className="absolute inset-x-3 bottom-3 line-clamp-2 text-sm text-[#f3f2ed]">
                                                {reel.title}
                                            </p>
                                        )}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#0f0f0e] px-6 py-16 text-center">
                            <p className="font-serif text-2xl italic text-[#d4d3ce]">
                                Reels are on their way
                            </p>
                            <p className="mt-2 text-sm text-[#8b8a85]">
                                Fresh short-form content will land here soon.
                            </p>
                        </div>
                    )}
                </div>

                {/* Closing CTA */}
                <div className="mt-24 flex justify-center sm:mt-32">
                    <a
                        href="#contact"
                        className="inline-flex h-12 items-center gap-5 rounded-full border border-white/15 bg-[#141413]/90 px-6 text-sm text-[#f3f2ed] transition hover:border-white/30 hover:bg-[#1e1e1c]"
                    >
                        <span>See more about me.</span>
                        <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
        </section>
    );
}

function SubHeading({ index, label }) {
    return (
        <div className="mb-8 flex items-center gap-4">
            <span className="font-serif text-sm italic text-[#e06d2b]">{index}</span>
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#d4d3ce]">
                {label}
            </h3>
            <span className="h-px flex-1 bg-white/10" />
            
        </div>
    );
}

function PlayIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-5 w-5" aria-hidden="true">
            <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
        </svg>
    );
}

export default Work;