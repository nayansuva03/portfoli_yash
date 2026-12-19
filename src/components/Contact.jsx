import { useState } from "react";

const EMAIL = "yashgirigoswami22@gmail.com";
const WHATSAPP_NUMBER = "917096818181";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    // No backend needed: opens the visitor's email app with everything pre-filled.
    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = `Message from ${form.name || "your website"}`;
        const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
            subject
        )}&body=${encodeURIComponent(body)}`;
    };

    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hi Yash, I found you through your website."
    )}`;

    const inputClass =
        "w-full rounded-xl border border-white/10 bg-[#0f0f0e] px-4 py-3 text-sm text-[#f3f2ed] placeholder:text-[#5f5e59] outline-none transition focus:border-[#e06d2b]/70 focus:bg-[#141413]";

    return (
        <section
            id="contact"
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

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#e06d2b]/10 blur-[120px]"
            />

            <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    {/* Left: copy + quick links */}
                    <div className="lg:col-span-5">
                        <div className="mb-4 flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#a8a7a2]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#e06d2b]" />
                            <span>Contact</span>
                        </div>
                        <h2 className="font-serif text-5xl leading-[0.95] tracking-[-0.02em] sm:text-7xl">
                            Let&apos;s <span className="font-normal italic">talk</span>
                        </h2>
                        <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#a8a7a2] sm:text-base">
                            Have a song, a collaboration or a project in mind? Send a message
                            and I&apos;ll get back to you.
                        </p>

                        <ul className="mt-10 space-y-4">
                            <li>
                                <a
                                    href={`mailto:${EMAIL}`}
                                    className="group flex items-center justify-between gap-4 border-b border-white/10 pb-4 transition hover:border-white/30"
                                >
                                    <span>
                                        <span className="block text-[11px] uppercase tracking-[0.22em] text-[#77766f]">
                                            Email
                                        </span>
                                        <span className="mt-1 block break-all text-sm text-[#ecebe6]">
                                            {EMAIL}
                                        </span>
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className="text-[#a8a7a2] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                                    >
                                        ↗
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between gap-4 border-b border-white/10 pb-4 transition hover:border-white/30"
                                >
                                    <span>
                                        <span className="block text-[11px] uppercase tracking-[0.22em] text-[#77766f]">
                                            WhatsApp
                                        </span>
                                        <span className="mt-1 block text-sm text-[#ecebe6]">
                                            +91 70968 18181
                                        </span>
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className="text-[#a8a7a2] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                                    >
                                        ↗
                                    </span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Right: form */}
                    <form
                        onSubmit={handleSubmit}
                        className="rounded-[28px] border border-white/10 bg-[#0b0b0a] p-6 sm:p-8 lg:col-span-7"
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <label className="block">
                                <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[#77766f]">
                                    Your name
                                </span>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Nayan Suva"
                                    className={inputClass}
                                />
                            </label>
                            <label className="block">
                                <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[#77766f]">
                                    Your email
                                </span>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className={inputClass}
                                />
                            </label>
                        </div>

                        <label className="mt-5 block">
                            <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[#77766f]">
                                Message
                            </span>
                            <textarea
                                name="message"
                                required
                                rows={6}
                                value={form.message}
                                onChange={handleChange}
                                placeholder="Tell me about your idea…"
                                className={`${inputClass} resize-none`}
                            />
                        </label>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                            <p className="text-xs text-[#77766f]">
                                Opens your email app with the message ready to send.
                            </p>
                            <button
                                type="submit"
                                className="group inline-flex h-12 items-center gap-5 rounded-full border border-white/15 bg-[#e06d2b] px-6 text-sm font-medium text-white transition hover:bg-[#ea7a38]"
                            >
                                <span>Send message</span>
                                <span
                                    aria-hidden="true"
                                    className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                >
                                    ↗
                                </span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}