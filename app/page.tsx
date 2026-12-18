const links = [
  { label: "Website", sub: "nexlevr.app", href: "https://nexlevr.app" },
  { label: "WhatsApp Channel", sub: "Updates & announcements", href: "https://whatsapp.com/channel/0029VagpP7n6RGJARH1bEJ2Z" },
  { label: "Instagram", sub: "@nexlevr", href: "https://www.instagram.com/nexlevr/" },
  { label: "LinkedIn", sub: "NEXLEVR", href: "https://www.linkedin.com/company/103313540/" },
  { label: "GitHub", sub: "github.com/Nexlevr", href: "https://github.com/Nexlevr" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0b0a] text-[#f6f3ee] flex items-center justify-center px-5 py-16">
      <div className="pointer-events-none fixed -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#e11d1d]/25 blur-3xl" />

      <div className="relative w-full max-w-md">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#e11d1d] bg-[#171412] shadow-[0_0_40px_rgba(225,29,29,0.35)]">
            <span className="text-2xl font-black italic tracking-tighter leading-none">
              NEX<br /><span className="text-[#e11d1d]">LEVR</span>
            </span>
          </div>
          <h1 className="mt-6 text-4xl font-black uppercase tracking-tight">
            Nex<span className="text-[#e11d1d]">levr</span>
          </h1>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.3em] text-neutral-400">
            The unfair advantage
          </p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Taking on new projects
          </span>
        </div>

        {/* Links */}
        <ul className="mt-10 space-y-4">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#171412] px-6 py-4 transition hover:-translate-y-0.5 hover:border-[#e11d1d] hover:bg-[#e11d1d]"
              >
                <div>
                  <p className="text-lg font-bold">{l.label}</p>
                  <p className="text-sm text-neutral-400 group-hover:text-white/80">{l.sub}</p>
                </div>
                <span className="text-2xl font-bold text-[#e11d1d] transition group-hover:translate-x-1 group-hover:text-white">→</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center text-xs text-neutral-500">
          © 2026 Nexlevr. Building what&apos;s next.
        </p>
      </div>
    </main>
  );
}