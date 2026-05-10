import { motion } from "framer-motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#thoughts", label: "Thoughts" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 inset-x-0 z-50 flex justify-center pt-4 px-4"
    >
      <nav className="glass rounded-full px-3 py-2 flex items-center gap-1 shadow-elegant">
        <a href="#top" className="px-3 py-1.5 text-sm font-semibold tracking-tight">
          <span className="text-gradient">EOT</span>
          <span className="text-muted-foreground/60">.dev</span>
        </a>
        <span className="w-px h-5 bg-border mx-1 hidden sm:block" />
        <ul className="hidden md:flex items-center gap-0.5">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-secondary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="ml-1 px-4 py-1.5 text-xs font-medium rounded-full bg-emerald-gradient text-primary-foreground shadow-glow hover:opacity-90 transition"
        >
          Book a Call
        </a>
      </nav>
    </motion.header>
  );
}