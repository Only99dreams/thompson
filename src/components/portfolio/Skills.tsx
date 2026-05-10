import { Section } from "./Section";
import { motion } from "framer-motion";

const groups = [
  { title: "Backend Engineering", items: ["Node.js", "TypeScript", "Go", "Python", "REST", "GraphQL", "WebSockets"] },
  { title: "System Architecture", items: ["Event-driven", "Microservices", "Queues", "CQRS", "Domain modeling"] },
  { title: "Cloud & DevOps", items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform", "Cloudflare"] },
  { title: "AI & Automation", items: ["OpenAI", "Anthropic", "LangChain", "Vector DBs", "RAG", "Agents"] },
  { title: "Databases", items: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "Prisma"] },
  { title: "Product Engineering", items: ["React", "Next.js", "Tailwind", "TanStack", "Framer Motion"] },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Capabilities"
      title={<>The full-stack of <span className="text-gradient">systems thinking</span>.</>}
      description="A toolkit forged across production systems, distributed teams, and high-stakes startup execution."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="glass rounded-2xl p-6 hover:border-primary/40 transition"
          >
            <div className="text-xs font-mono text-primary uppercase tracking-widest">{String(i + 1).padStart(2, "0")}</div>
            <h3 className="font-semibold mt-2 mb-4">{g.title}</h3>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((t) => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-secondary/60 border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}