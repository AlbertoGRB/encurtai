const linkClass = "underline hover:text-zinc-900 dark:hover:text-zinc-100";

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {children}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="px-6 py-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
      Feito por{" "}
      <ExternalLink href="https://github.com/AlbertoGRB">
        Alberto Gabriel
      </ExternalLink>
      {" · "}
      <ExternalLink href="https://github.com/AlbertoGRB/encurtai">
        Código no GitHub
      </ExternalLink>
      {" · "}
      <ExternalLink href="https://www.instagram.com/iaexplicadaoficial/">
        IA Explicada no Instagram
      </ExternalLink>
    </footer>
  );
}
