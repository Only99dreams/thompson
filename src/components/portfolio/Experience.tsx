import { Section } from "./Section";
import { motion } from "framer-motion";

const items = [
  { role: "Co-Founder & Engineer", org: "ShopAfrica", period: "2024 — Present", desc: "Architecting commerce infrastructure for African vendors — payments, storefronts, logistics." },
  { role: "CTO", org: "Investours", period: "2024 — Present", desc: "Leading engineering for a unified tourism super app spanning flights, hotels, transit, and dining." },
  { role: "Co-Founder", org: "Orvantis", period: "2023 — Present", desc: "Building AI-native automation systems and the orchestration layer behind SocialPilot." },
  { role: "Backend Engineer", org: "Graintox", period: "2023 — 2024", desc: "Owned backend services, API design, and data pipelines for production workloads." },
  { role: "Freelance Systems Engineer", org: "Independent", period: "2021 — 2023", desc: "Shipped backend systems, integrations, and platform work for clients across three continents." },
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Trajectory"
      title={<>A track record of <span className="text-gradient">technical ownership</span>.</>}
    >
      <div className="relative">
        <div className="absolute left-3 md:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />
        <div className="space-y-6">
          {items.map((it, i) => (
            <motion.div
              key={it.org + it.period}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="relative pl-12 md:pl-16"
            >
              <div className="absolute left-0 top-2 w-7 h-7 md:w-8 md:h-8 rounded-full glass flex items-center justify-center shadow-glow">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              </div>
              <div className="glass rounded-2xl p-5 hover:border-primary/40 transition">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-lg">{it.role} <span className="text-primary">· {it.org}</span></h3>
                  <span className="text-xs font-mono text-muted-foreground">{it.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{it.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}