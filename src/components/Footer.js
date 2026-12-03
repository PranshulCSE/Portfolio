export default function Footer({ profile }) {
  const year = new Date().getFullYear();
  const socials = profile?.socials || {};

  const links = [
    { label: "github", href: socials.github },
    { label: "linkedin", href: socials.linkedin },
    { label: "leetcode", href: socials.leetcode },
    { label: "gfg", href: socials.gfg },
  ].filter((l) => l.href);

  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="panel bg-elevated p-4 font-mono text-xs text-muted">
          <p>
            <span className="text-mint">pranshul@portfolio</span>
            <span className="text-muted">:~$</span>{" "}
            <span className="text-ink">echo &quot;thanks for stopping by&quot;</span>
          </p>
          <p className="mt-1 text-ink">thanks for stopping by</p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-muted">
            © {year} {profile?.name || "Pranshul"}. Built with Next.js.
          </p>
          {links.length > 0 && (
            <div className="flex flex-wrap gap-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-muted transition-colors hover:text-mint"
                >
                  /{l.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
