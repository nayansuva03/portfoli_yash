import portrait from "../assets/images/portrait.png"


const BIRTH_DATE = new Date(2007, 8, 18); // 18 September 2007

function getAge(born) {
    const now = new Date();
    let age = now.getFullYear() - born.getFullYear();
    const hadBirthday =
        now.getMonth() > born.getMonth() ||
        (now.getMonth() === born.getMonth() && now.getDate() >= born.getDate());
    if (!hadBirthday) age -= 1;
    return age;
}

const INTERESTS = ["Singing", "Harmonium", "Keyboard", "Music Production", "YouTube"];

const LINKS = [
    {
        label: "YouTube",
        handle: "@mr_yash018",
        href: "https://www.youtube.com/@mr_yash018",
        icon: "youtube",
    },
    {
        label: "YouTube · Label",
        handle: "@yarodigitalpresents",
        href: "https://www.youtube.com/@yarodigitalpresents",
        icon: "youtube",
    },
    {
        label: "Instagram",
        handle: "@mr_yash_goswami18",
        href: "https://www.instagram.com/mr_yash_goswami18/",
        icon: "instagram",
    },
    {
        label: "WhatsApp",
        handle: "+91 70968 18181",
        href: "https://wa.me/917096818181",
        icon: "whatsapp",
    },
    {
        label: "Email",
        handle: "yashgirigoswami22@gmail.com",
        href: "mailto:yashgirigoswami22@gmail.com",
        icon: "mail",
    },
];

export default function AboutMe({
    portraitSrc = portrait,
    portraitPosition = "50% 30%",
}) {
    const age = getAge(BIRTH_DATE);

    const facts = [
        { label: "Full name", value: "Yash Giri Yogesh Giri Goswami" },
        { label: "Age", value: `${age} years` },
        { label: "Born", value: "18 September 2007" },
        { label: "Based in", value: "Junagadh, Gujarat, India" },
        { label: "Height", value: "Approx. 5′8″" },
        { label: "Languages", value: "Gujarati, Hindi" },
    ];

    return (
        <section
            id="about"
            className="relative scroll-mt-24 overflow-hidden bg-[#070707] text-[#f3f2ed]"
        >
            {/* Editorial grid lines */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mx-auto grid max-w-6xl grid-cols-4"
            >
                <div className="border-x border-white/[0.05]" />
                <div className="border-r border-white/[0.05]" />
                <div className="border-r border-white/[0.05]" />
                <div className="border-r border-white/[0.05]" />
            </div>

            {/* Soft warm glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-[#e06d2b]/10 blur-[120px]"
            />

            <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32">
                {/* Header */}
                <header className="mb-14 sm:mb-20">
                    <div className="mb-4 flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#a8a7a2]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#e06d2b]" />
                        <span>About me</span>
                    </div>
                    <h2 className="font-serif text-5xl leading-[0.95] tracking-[-0.02em] sm:text-7xl">
                        The person <span className="font-normal italic">behind the music</span>
                    </h2>
                </header>

                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    {/* Portrait */}
                    <div className="lg:col-span-5">
                        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[28px] border border-white/10 bg-[#141413] lg:max-w-none">
                            <img
                                src={portraitSrc}
                                alt="Yash Goswami"
                                style={{ objectPosition: portraitPosition }}
                                className="h-full w-full object-cover grayscale contrast-110"
                            />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(217,119,6,0.14),transparent_65%)]" />
                            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#070707]/90 to-transparent" />

                            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                                <div>
                                    <p className="font-serif text-2xl leading-none">
                                        Yash <span className="italic">Goswami</span>
                                    </p>
                                    <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-[#c7c6c1]">
                                        Junagadh · Gujarat
                                    </p>
                                </div>
                                <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#d4d3ce] backdrop-blur-sm">
                                    {age} yrs
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="lg:col-span-7">
                        <p className="font-serif text-2xl leading-snug text-[#f5f4ef] sm:text-3xl">
                            Hi, I&apos;m Yash — a {age}-year-old singer and musician from
                            Junagadh, making music and content from the heart.
                        </p>
                        <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#a8a7a2] sm:text-base">
                            I sing, play the harmonium and keyboard, and produce music. When
                            I&apos;m not in the studio, I&apos;m sharing it all on YouTube and
                            Instagram, and studying BCA alongside.
                        </p>

                        {/* Facts */}
                        <dl className="mt-10 grid sm:grid-cols-2 sm:gap-x-10">
                            {facts.map((f) => (
                                <div
                                    key={f.label}
                                    className="flex items-baseline justify-between gap-6 border-b border-white/10 py-4"
                                >
                                    <dt className="text-[11px] uppercase tracking-[0.22em] text-[#77766f]">
                                        {f.label}
                                    </dt>
                                    <dd className="text-right text-sm text-[#ecebe6]">{f.value}</dd>
                                </div>
                            ))}
                            <div className="flex flex-col gap-2 border-b border-white/10 py-4 sm:col-span-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                                <dt className="text-[11px] uppercase tracking-[0.22em] text-[#77766f]">
                                    Education
                                </dt>
                                <dd className="text-sm leading-relaxed text-[#ecebe6] sm:max-w-md sm:text-right">
                                    BCA, Semester 4 ·{" "}
                                    <span className="text-[#c7c6c1]">
                                        Shastri Swami Shree Dharmajivandasji Institute of
                                        Information Technology
                                    </span>
                                </dd>
                            </div>
                        </dl>

                        {/* Interests */}
                        <div className="mt-10">
                            <h3 className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#d4d3ce]">
                                Hobbies &amp; interests
                            </h3>
                            <ul className="flex flex-wrap gap-3">
                                {INTERESTS.map((item) => (
                                    <li
                                        key={item}
                                        className="rounded-full border border-white/15 bg-[#141413]/90 px-5 py-2 text-sm text-[#e6e5e0] transition hover:border-[#e06d2b]/60 hover:text-white"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Find me */}
                <div className="mt-24 sm:mt-28">
                    <div className="mb-8 flex items-center gap-4">
                        <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#d4d3ce]">
                            Find me online
                        </h3>
                        <span className="h-px flex-1 bg-white/10" />
                    </div>

                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {LINKS.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    target={link.href.startsWith("http") ? "_blank" : undefined}
                                    rel="noopener noreferrer"
                                    className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-[#0f0f0e] p-5 transition duration-300 hover:border-white/25 hover:bg-[#161614]"
                                >
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#141413] text-[#e6e5e0] transition duration-300 group-hover:border-[#e06d2b] group-hover:bg-[#e06d2b] group-hover:text-white">
                                        <Icon name={link.icon} />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-[11px] uppercase tracking-[0.2em] text-[#77766f]">
                                            {link.label}
                                        </span>
                                        <span className="mt-1 block truncate text-sm text-[#ecebe6]">
                                            {link.handle}
                                        </span>
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className="text-[#a8a7a2] transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                                    >
                                        ↗
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

function Icon({ name }) {
    const common = {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.75,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: "h-5 w-5",
        "aria-hidden": true,
    };

    switch (name) {
        case "youtube":
            return (
                <svg {...common}>
                    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                    <path d="M10.5 9.5v5l4.2-2.5-4.2-2.5Z" fill="currentColor" />
                </svg>
            );
        case "instagram":
            return (
                <svg {...common}>
                    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17" cy="7" r="0.6" fill="currentColor" />
                </svg>
            );
        case "whatsapp":
            return (
                <svg {...common}>
                    <path d="M4 20l1.2-4.1A8 8 0 1 1 8.2 19L4 20Z" />
                    <path d="M9.2 9c.3 2.3 2.5 4.5 5 5.2l1.1-1.1-1.9-.9-.8.6c-.9-.4-1.7-1.200-2.100-2.100l.6-.8-.9-1.900L9.200 9Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case "mail":
        default:
            return (
                <svg {...common}>
                    <rect x="3" y="5.5" width="18" height="13" rx="3" />
                    <path d="M4 7.5l8 6 8-6" />
                </svg>
            );
    }
}