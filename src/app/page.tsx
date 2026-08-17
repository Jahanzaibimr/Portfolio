"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, MessageCircle, Download } from "lucide-react";
import NetworkGraph from "@/components/NetworkGraph";
import NetworkField from "@/components/NetworkField";
import ThemeToggle from "@/components/ThemeToggle";
import MobileNav from "@/components/MobileNav";
import { PROJECTS } from "@/lib/projects";
import { DESIGNS } from "@/lib/designs";
import { BANNERS } from "@/lib/banners";
import { EMOTES } from "@/lib/emotes";
import { OVERLAYS } from "@/lib/overlays";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

const SKILLS = [
  "Next.js", "React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "WordPress",
];

const EXPERIENCE = [
  {
    role: "Team Lead \u2014 Sales",
    org: "Quantumverse",
    period: "Jun 2024 \u2014 Oct 2025",
    body: "Cultivated strong client relationships, increasing repeat business by 40%, and drove 150% of sales targets through strategic team leadership.",
  },
  {
    role: "Frontend Developer",
    org: "Freelance",
    period: "Jan 2023 \u2014 Oct 2023",
    body: "Crafted responsive web designs that boosted user engagement by 30%.",
  },
  {
    role: "Digital Marketing Assistant",
    org: "W Digital",
    period: "May 2022 \u2014 Oct 2022",
    body: "Created compelling content that drove a 15% rise in lead generation.",
  },
];

const EDUCATION = [
  {
    school: "Virtual University of Pakistan",
    degree: "Bachelor of Science, Computer Science",
    period: "2021 \u2014 2026",
  },
  {
    school: "Government Degree Boys College, Gulistan-e-Jauhar",
    degree: "Intermediate, Pre-Engineering",
    period: "2018 \u2014 2020",
  },
];

const CERTIFICATIONS = [{ name: "React JS", issuer: "Certification", date: "" }];

const ACHIEVEMENTS = [
  "Improved website performance by 45%",
  "Reduced page load time by 30%",
];

const SERVICES = [
  {
    title: "SaaS & Web Applications",
    body: "End-to-end product builds: authentication, real-time data, dashboards, and the backend to support them.",
  },
  {
    title: "Custom Dashboards",
    body: "Internal tools and admin panels that make complex data usable, built around how your team actually works.",
  },
  {
    title: "Landing Pages & Marketing Sites",
    body: "Conversion-focused sites with production-grade motion design, not templates dressed up to look custom.",
  },
];

export default function Home() {
  return (
    <div className="relative">
      <NetworkField />
      {/* Nav */}
      <header className="relative z-10 max-w-5xl mx-auto flex items-center justify-between px-4 sm:px-6 py-6">
        <span className="font-display text-lg">Jahanzaib Imran</span>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
          <a href="#work" className="hover:text-foreground transition-colors">Work</a>
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#design" className="hover:text-foreground transition-colors">Design</a>
          <a href="#banners" className="hover:text-foreground transition-colors">Banners</a>
          <a href="#emotes" className="hover:text-foreground transition-colors">Emotes</a>
          <a href="#overlays" className="hover:text-foreground transition-colors">Overlays</a>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <MobileNav />
          <a
            href="#contact"
            className="hidden sm:inline-block text-sm bg-dark text-white rounded-full px-4 py-2 hover:opacity-90 transition-opacity"
          >
            Get in touch
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-16 sm:pb-24 grid md:grid-cols-2 gap-10 items-center">
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.1]">
            Web apps that <span className="italic text-accent">run themselves</span> once you ship them.
          </h1>
          <p className="mt-6 text-base text-muted max-w-md leading-relaxed">
            I&apos;m a full-stack developer building modern SaaS platforms and web applications, from database
            to deployment.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-dark text-white rounded-full px-6 py-3 text-sm hover:opacity-90 transition-opacity"
            >
              See the work <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 border-hairline rounded-full px-6 py-3 text-sm hover:border-accent transition-colors"
            >
              Download CV <Download className="w-4 h-4" />
            </a>
            <a href="#contact" className="text-sm text-muted hover:text-foreground transition-colors">
              Get in touch
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="aspect-square"
        >
          <NetworkGraph />
        </motion.div>
      </section>

      {/* Selected Work */}
      <section id="work" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-hairline">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="mb-14">
          <span className="text-xs uppercase tracking-widest text-muted">01 &mdash; Selected Work</span>
          <h2 className="font-display text-3xl sm:text-4xl mt-3">Recent builds.</h2>
        </motion.div>

        <div className="space-y-6">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.slug}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl bg-card p-7 sm:p-10 grid sm:grid-cols-[1fr_auto] gap-6 items-start border-l-4"
              style={{ borderLeftColor: project.accent, background: `linear-gradient(135deg, ${project.accentSoft}, transparent 60%), var(--color-bg-card)` }}
            >
              <div>
                <div className="flex items-center gap-3 text-xs text-muted mb-3">
                  <span>{project.year}</span>
                  <span>&middot;</span>
                  <span>{project.tagline}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl mb-3">{project.name}</h3>
                <p className="text-sm text-muted leading-relaxed max-w-lg mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="text-xs rounded-full px-3 py-1 border"
                      style={{ borderColor: project.accentSoft, color: project.accent, background: project.accentSoft }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white rounded-full px-5 py-2.5 text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
                  style={{ background: project.dark, border: `1px solid ${project.accent}` }}
                >
                  View live <ArrowUpRight className="w-4 h-4" style={{ color: project.accent }} />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 bg-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <span className="text-xs uppercase tracking-widest text-muted-on-dark">02 &mdash; About</span>
            <h2 className="font-display text-3xl sm:text-4xl mt-3 max-w-xl">
              I build software the way I&apos;d want to use it: fast, clear, and dependable.
            </h2>
            <p className="text-muted-on-dark mt-6 max-w-lg leading-relaxed">
              Based in Karachi, Pakistan. I&apos;m a frontend developer with a background that spans digital
              marketing and sales team leadership, currently finishing a BS in Computer Science at Virtual
              University of Pakistan. That mix shapes how I build: interfaces designed to actually convert
              and hold up under real use, not just look good in a mockup.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-3 mt-10">
            {SKILLS.map((skill, idx) => (
              <motion.span
                key={skill}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className="text-sm bg-dark-elevated rounded-full px-4 py-2 text-white/80"
              >
                {skill}
              </motion.span>
            ))}
          </div>

          <div className="mt-16 grid sm:grid-cols-2 gap-6">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div
                key={exp.role}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.08 }}
                className="border-t border-white/10 pt-5"
              >
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3 className="font-display text-lg">{exp.role}</h3>
                  <span className="text-xs text-muted-on-dark whitespace-nowrap">{exp.period}</span>
                </div>
                <p className="text-sm text-accent mb-2">{exp.org}</p>
                <p className="text-sm text-muted-on-dark leading-relaxed">{exp.body}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 grid sm:grid-cols-3 gap-10">
            <div>
              <span className="text-xs uppercase tracking-widest text-muted-on-dark mb-4 block">Education</span>
              <div className="space-y-5">
                {EDUCATION.map((ed, idx) => (
                  <motion.div
                    key={ed.school}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: idx * 0.08 }}
                  >
                    <h4 className="text-sm font-medium">{ed.school}</h4>
                    <p className="text-sm text-muted-on-dark">{ed.degree}</p>
                    <p className="text-xs text-muted-on-dark mt-0.5">{ed.period}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-muted-on-dark mb-4 block">Certifications</span>
              <div className="space-y-5">
                {CERTIFICATIONS.map((cert, idx) => (
                  <motion.div
                    key={cert.name}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: idx * 0.08 }}
                  >
                    <h4 className="text-sm font-medium">{cert.name}</h4>
                    <p className="text-sm text-muted-on-dark">{cert.issuer}</p>
                    <p className="text-xs text-muted-on-dark mt-0.5">{cert.date}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-muted-on-dark mb-4 block">Achievements</span>
              <div className="space-y-3">
                {ACHIEVEMENTS.map((a, idx) => (
                  <motion.p
                    key={a}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: idx * 0.08 }}
                    className="text-sm text-muted-on-dark"
                  >
                    {a}
                  </motion.p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-hairline">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="mb-14">
          <span className="text-xs uppercase tracking-widest text-muted">03 &mdash; Services</span>
          <h2 className="font-display text-3xl sm:text-4xl mt-3">What I work on.</h2>
        </motion.div>
        <div className="grid sm:grid-cols-3 gap-6">
          {SERVICES.map((s, idx) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl border-hairline bg-card p-7"
            >
              <h3 className="font-display text-xl mb-2">{s.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Design Work */}
      <section id="design" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-hairline">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="mb-14">
          <span className="text-xs uppercase tracking-widest text-muted">04 &mdash; Design Work</span>
          <h2 className="font-display text-3xl sm:text-4xl mt-3">Streamer &amp; gaming logos.</h2>
          <p className="text-muted mt-3 max-w-lg">Character-driven logo design for streamers, gamers, and esports brands.</p>
        </motion.div>

        {DESIGNS.length === 0 ? (
          <p className="text-sm text-muted">More design work coming soon.</p>
        ) : (
          <div className="grid sm:grid-cols-3 gap-5">
            {DESIGNS.map((d, idx) => (
              <motion.div
                key={d.slug}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.06 }}
                className="rounded-2xl overflow-hidden border-hairline bg-card"
              >
                <div className="relative aspect-square">
                  <Image src={d.image} alt={d.client} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-sm font-medium">{d.client}</p>
                  <p className="text-xs text-muted mt-0.5">{d.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Channel Banners */}
      <section id="banners" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-hairline">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="mb-14">
          <span className="text-xs uppercase tracking-widest text-muted">05 &mdash; Channel Banners</span>
          <h2 className="font-display text-3xl sm:text-4xl mt-3">Twitch &amp; YouTube banners.</h2>
          <p className="text-muted mt-3 max-w-lg">Wide-format channel art built to match each streamer&apos;s brand.</p>
        </motion.div>

        {BANNERS.length === 0 ? (
          <p className="text-sm text-muted">More banner work coming soon.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-5">
            {BANNERS.map((b, idx) => (
              <motion.div
                key={b.slug}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.06 }}
                className="rounded-2xl overflow-hidden border-hairline bg-card"
              >
                <div className="relative aspect-[16/5]">
                  <Image src={b.image} alt={b.client} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-sm font-medium">{b.client}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Emotes */}
      <section id="emotes" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-hairline">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="mb-14">
          <span className="text-xs uppercase tracking-widest text-muted">06 &mdash; Emotes</span>
          <h2 className="font-display text-3xl sm:text-4xl mt-3">Custom emote sheets.</h2>
          <p className="text-muted mt-3 max-w-lg">Expression sets built for chat: happy, sad, hype, GG, and everything in between.</p>
        </motion.div>

        {EMOTES.length === 0 ? (
          <p className="text-sm text-muted">More emote work coming soon.</p>
        ) : (
          <div className="grid sm:grid-cols-3 gap-5">
            {EMOTES.map((e, idx) => (
              <motion.div
                key={e.slug}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.06 }}
                className="rounded-2xl overflow-hidden border-hairline bg-card"
              >
                <div className="relative aspect-square">
                  <Image src={e.image} alt={e.client} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-sm font-medium">{e.client}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Overlays */}
      <section id="overlays" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-hairline">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="mb-14">
          <span className="text-xs uppercase tracking-widest text-muted">07 &mdash; Overlays</span>
          <h2 className="font-display text-3xl sm:text-4xl mt-3">Stream overlays &amp; screens.</h2>
          <p className="text-muted mt-3 max-w-lg">Full overlay kits: webcam frames, starting/ending screens, panels, and animated states.</p>
        </motion.div>

        {OVERLAYS.length === 0 ? (
          <p className="text-sm text-muted">More overlay work coming soon.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-5">
            {OVERLAYS.map((o, idx) => (
              <motion.div
                key={o.slug}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.06 }}
                className="rounded-2xl overflow-hidden border-hairline bg-card"
              >
                <div className="relative aspect-video bg-dark">
                  {o.type === "video" ? (
                    <video
                      src={o.media}
                      className="absolute inset-0 w-full h-full object-cover"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <Image src={o.media} alt={o.client} fill className="object-cover" />
                  )}
                </div>
                <div className="p-4 flex items-center justify-between">
                  <p className="text-sm font-medium">{o.client}</p>
                  {o.type === "video" && (
                    <span className="text-xs text-accent uppercase tracking-wide">Animated</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 bg-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <span className="text-xs uppercase tracking-widest text-muted-on-dark">08 &mdash; Contact</span>
            <h2 className="font-display text-3xl sm:text-4xl mt-3 max-w-xl mx-auto">
              Have a project in mind? <span className="italic">Let&apos;s talk.</span>
            </h2>
            <a
              href="https://wa.me/923152147596"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 bg-accent text-white rounded-full px-7 py-3.5 text-sm hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-4 h-4" /> Message on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <span>Jahanzaib Imran</span>
        <span>&copy; 2026. Built in Karachi.</span>
      </footer>
    </div>
  );
}
