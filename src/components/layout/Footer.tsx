import { Globe, Link2, ArrowUpRight } from "lucide-react";

const socialLinks = [
  { icon: Globe, label: "Instagram", href: "#" },
  { icon: Link2, label: "LinkedIn", href: "#" },
];

const footerLinks = [
  { label: "Réalisations", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-1">
              <span className="text-base font-bold tracking-wider text-foreground uppercase">
                Atelier
              </span>
              <span className="text-primary mx-1 text-xl font-light">·</span>
              <span className="text-base font-bold tracking-wider text-foreground uppercase">
                Moreau
              </span>
            </div>
            <p className="text-sm text-muted-foreground/70 leading-relaxed max-w-xs">
              Ébénisterie artisanale d&apos;exception pour les entreprises qui
              exigent le meilleur du bois.
            </p>
            <div className="flex items-center gap-3 mt-2">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-md border border-white/8 flex items-center justify-center text-muted-foreground/70 hover:text-primary hover:border-primary/30 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground/70 uppercase tracking-widest mb-5">
              Navigation
            </h3>
            <ul className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground/70 uppercase tracking-widest mb-5">
              Atelier
            </h3>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>Fécamp, Normandie</span>
              <span>France</span>
              <a
                href="mailto:contact@atelier-moreau.fr"
                className="hover:text-primary transition-colors duration-300 mt-1"
              >
                contact@atelier-moreau.fr
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Atelier Moreau. Tous droits réservés.
          </p>
          <p className="text-xs text-zinc-700 italic">
            Fait avec soin, bois &amp; passion — Normandie
          </p>
        </div>
      </div>
    </footer>
  );
}
