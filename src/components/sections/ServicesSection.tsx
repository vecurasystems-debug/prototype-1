"use client";

import { Building2, Gift, Signpost, ArrowRight, Check } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { SectionLabel } from "@/components/common/SectionLabel";
import { cn } from "@/lib/utils";

const services = [
  {
    id: "amenagement",
    icon: Building2,
    title: "Aménagement de Bureaux",
    subtitle: "Espaces de travail d'exception",
    description:
      "Nous concevons et fabriquons des mobiliers sur mesure qui transforment vos espaces professionnels en environnements inspirants et distinctifs.",
    features: [
      "Bureaux et postes de travail sur mesure",
      "Bibliothèques et rangements intégrés",
      "Tables de réunion en bois massif",
      "Espaces de réception & accueil",
      "Agencement & conseil en aménagement",
    ],
    tag: "Mobilier sur mesure",
    featured: false,
  },
  {
    id: "cadeaux",
    icon: Gift,
    title: "Cadeaux d'Affaires Premium",
    subtitle: "Offrir autrement",
    description:
      "Pour vos clients, partenaires et équipes, des objets en bois gravés avec soin qui marquent les esprits durablement — bien au-delà du packaging ordinaire.",
    features: [
      "Coffrets et écrins en bois gravé",
      "Stylos, gadgets & objets bois premium",
      "Plaques de remerciement et trophées",
      "Personnalisation logo / texte laser",
      "Production en série ou unitaire",
    ],
    tag: "Cadeaux personnalisés",
    featured: true,
  },
  {
    id: "signaletique",
    icon: Signpost,
    title: "Signalétique Premium",
    subtitle: "Votre marque en bois",
    description:
      "Vos plateaux, couloirs et façades méritent une identité visuelle à la hauteur. Nous sculptons votre marque dans le bois pour une présence incomparable.",
    features: [
      "Logos et enseignes murales sculptés",
      "Plaques de bureau & directionnelles",
      "Numéros de chambre & hôtellerie",
      "Panneaux d'inscription et réception",
      "Finitions : naturel, teinté, laqué",
    ],
    tag: "Identité visuelle bois",
    featured: false,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-background relative overflow-hidden"
    >
      {/* Subtle background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(217,119,6,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedSection direction="up">
            <SectionLabel className="mb-4">Services</SectionLabel>
          </AnimatedSection>
          <AnimatedSection direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mt-4 mb-4">
              Des prestations taillées{" "}
              <span className="text-primary">pour les entreprises.</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection direction="up" delay={0.2}>
            <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              Que vous souhaitiez aménager un espace, offrir une expérience ou
              affirmer votre marque, nous avons la solution artisanale.
            </p>
          </AnimatedSection>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.id} delay={0.1 * index} direction="up">
                <div
                  className={cn(
                    "group relative flex flex-col h-full rounded-xl border p-7",
                    "transition-all duration-500",
                    service.featured
                      ? "border-primary/25 bg-gradient-to-b from-amber-500/5 to-transparent"
                      : "border-border-subtle bg-surface hover:border-primary/20",
                    "hover:shadow-[0_8px_40px_rgba(217,119,6,0.08)]"
                  )}
                >
                  {/* Featured badge */}
                  {service.featured && (
                    <div className="absolute top-4 right-4 px-2 py-0.5 text-xs rounded-full border border-primary/30 bg-primary/10 text-primary">
                      Populaire
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className={cn(
                      "w-11 h-11 rounded-lg flex items-center justify-center mb-6",
                      "border transition-colors duration-300",
                      service.featured
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-white/8 bg-white/4 text-muted-foreground group-hover:border-primary/25 group-hover:bg-primary/8 group-hover:text-primary"
                    )}
                  >
                    <Icon size={20} />
                  </div>

                  {/* Category tag */}
                  <span className="text-xs text-zinc-600 tracking-widest uppercase mb-2">
                    {service.tag}
                  </span>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {service.title}
                  </h3>
                  <p className="text-xs text-primary/70 mb-4 font-medium">
                    {service.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="flex flex-col gap-2.5 mt-auto">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <Check
                          size={13}
                          className="text-primary mt-0.5 shrink-0"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA link */}
                  <a
                    href="#contact"
                    className={cn(
                      "mt-8 flex items-center gap-1.5 text-sm font-medium",
                      "transition-colors duration-300 group/link",
                      service.featured
                        ? "text-primary"
                        : "text-muted-foreground/70 hover:text-primary"
                    )}
                  >
                    Demander un devis
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover/link:translate-x-0.5"
                    />
                  </a>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
