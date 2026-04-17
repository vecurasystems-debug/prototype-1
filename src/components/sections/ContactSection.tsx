"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2, MapPin, Clock, Mail } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { SectionLabel } from "@/components/common/SectionLabel";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  company: z.string().min(2, "Veuillez renseigner le nom de votre entreprise."),
  name: z.string().min(2, "Veuillez entrer votre nom complet."),
  email: z.string().email("Adresse email invalide."),
  phone: z.string().optional(),
  project: z
    .string()
    .min(20, "Décrivez votre projet en quelques mots (20 caractères min)."),
});

type ContactFormData = z.infer<typeof contactSchema>;

function UnderlineInput({
  id,
  label,
  placeholder,
  type = "text",
  error,
  ...props
}: {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs text-muted-foreground/70 tracking-widest uppercase">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className={cn(
          "input-underline w-full py-2.5 text-sm",
          error && "border-b-red-500/60"
        )}
        {...props}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-red-400/80"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function UnderlineTextarea({
  id,
  label,
  placeholder,
  error,
  ...props
}: {
  id: string;
  label: string;
  placeholder: string;
  error?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs text-muted-foreground/70 tracking-widest uppercase">
        {label}
      </label>
      <textarea
        id={id}
        placeholder={placeholder}
        rows={4}
        className={cn(
          "input-underline w-full py-2.5 text-sm resize-none",
          error && "border-b-red-500/60"
        )}
        {...props}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-red-400/80"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const infoItems = [
  {
    icon: MapPin,
    label: "Localisation",
    value: "Fécamp, Normandie",
  },
  {
    icon: Clock,
    label: "Délais",
    value: "2 à 6 semaines selon projet",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@atelier-moreau.fr",
  },
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Form data:", data);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-background relative">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="mb-16">
          <AnimatedSection direction="up">
            <SectionLabel className="mb-4">Contact</SectionLabel>
          </AnimatedSection>
          <AnimatedSection direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mt-4 mb-4">
              Parlons de votre{" "}
              <span className="text-primary">prochain projet.</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection direction="up" delay={0.2}>
            <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
              Décrivez-nous votre vision et nous vous répondrons sous 48h avec
              une première approche personnalisée.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <AnimatedSection direction="up" delay={0.15}>
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-16 gap-5"
                  >
                    <div className="w-16 h-16 rounded-full border border-primary/30 bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 size={28} className="text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Message envoyé !
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
                      Merci pour votre intérêt. Nous vous recontacterons dans les
                      48 heures avec une proposition adaptée.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-8"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <UnderlineInput
                        id="company"
                        label="Entreprise *"
                        placeholder="Votre société"
                        error={errors.company?.message}
                        {...register("company")}
                      />
                      <UnderlineInput
                        id="name"
                        label="Nom complet *"
                        placeholder="Prénom Nom"
                        error={errors.name?.message}
                        {...register("name")}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <UnderlineInput
                        id="email"
                        label="Email *"
                        type="email"
                        placeholder="vous@entreprise.fr"
                        error={errors.email?.message}
                        {...register("email")}
                      />
                      <UnderlineInput
                        id="phone"
                        label="Téléphone"
                        type="tel"
                        placeholder="+33 6 00 00 00 00"
                        {...register("phone")}
                      />
                    </div>

                    <UnderlineTextarea
                      id="project"
                      label="Décrivez votre projet *"
                      placeholder="Type de création souhaité, dimensions approximatives, délai, contexte d'utilisation..."
                      error={errors.project?.message}
                      {...register("project")}
                    />

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      disabled={isSubmitting}
                      className={cn(
                        "relative flex items-center justify-center gap-2.5",
                        "w-full sm:w-auto sm:self-start",
                        "px-8 py-3.5 rounded-lg text-sm font-semibold",
                        "bg-amber-600 text-black border border-primary/50",
                        "hover:bg-primary transition-all duration-300",
                        "disabled:opacity-60 disabled:cursor-not-allowed",
                        "glow-amber-sm"
                      )}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Envoyer ma demande
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </AnimatedSection>
          </div>

          {/* Info sidebar */}
          <div className="lg:col-span-2">
            <AnimatedSection direction="left" delay={0.3}>
              <div className="flex flex-col gap-8">
                {/* Divider */}
                <div className="lg:hidden h-px bg-white/5 w-full" />

                {infoItems.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg border border-white/8 bg-[#111] flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-zinc-600 uppercase tracking-widest mb-0.5">
                        {label}
                      </div>
                      <div className="text-sm text-muted-foreground">{value}</div>
                    </div>
                  </div>
                ))}

                {/* Note */}
                <div className="mt-4 p-4 rounded-lg border border-border-subtle bg-surface">
                  <p className="text-xs text-muted-foreground/70 leading-relaxed">
                    Chaque projet est unique. Nous proposons systématiquement une
                    visite en atelier ou une consultation vidéo avant tout devis
                    pour comprendre parfaitement votre besoin.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
