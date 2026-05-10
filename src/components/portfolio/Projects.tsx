import { Section } from "./Section";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    name: "ShopAfrica",
    tag: "Commerce Infrastructure",
    blurb: "Multi-vendor African marketplace with vendor systems, payment architecture, and digital storefronts built for low-bandwidth commerce.",
    stack: ["Node.js", "PostgreSQL", "Redis", "Next.js", "Stripe"],
    impact: "Vendor onboarding cut from days to minutes.",
  },
  {
    name: "SocialPilot",
    tag: "AI Automation Platform",
    blurb: "AI-powered social media automation — content generation, scheduling, and workflow orchestration for creators and brands.",
    stack: ["TypeScript", "OpenAI", "Queues", "Postgres"],
    impact: "10x content velocity for early users.",
  },
  {
    name: "Tourism Super App",
    tag: "Unified Booking",
    blurb: "Flights, hotels, buses, trains, and restaurants — unified under one AI-recommended booking architecture.",
    stack: ["Microservices", "GraphQL", "Vector Search", "React Native"],
    impact: "Single API surface across 5 verticals.",
  },
  {
    name: "Civic Tech Systems",
    tag: "Public Infrastructure",
    blurb: "Youth engagement & governance platforms — community systems built for accountability and participation at scale.",
    stack: ["Supabase", "Next.js", "Edge", "Webhooks"],
    impact: "Civic platforms used across communities.",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title={<>Systems shipped at the <span className="text-gradient">edge of what's possible</span>.</>}
      description="A snapshot of platforms, infrastructure, and products built across commerce, AI, tourism, and civic technology."
    >
      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="group relative glass rounded-3xl p-7 overflow-hidden hover:border-primary/40 transition-all"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-widest text-primary px-2 py-1 rounded-md bg-primary/10 border border-primary/20">{p.tag}</span>
                <div className="flex gap-2 opacity-60 group-hover:opacity-100 transition">
                  <a href="#" className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-secondary"><Github className="w-3.5 h-3.5" /></a>
                  <a href="#" className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-secondary"><ArrowUpRight className="w-3.5 h-3.5" /></a>
                </div>
              </div>
              <h3 className="text-2xl font-semibold mt-5 tracking-tight">{p.name}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.blurb}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="text-[11px] px-2 py-0.5 rounded-md bg-secondary/60 border border-border text-muted-foreground">{s}</span>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
                <div className="text-xs text-muted-foreground"><span className="text-primary font-mono">→</span> {p.impact}</div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}