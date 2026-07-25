import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, AnimatePresence } from "motion/react";
import {
  ArrowRight, ArrowUpRight, Download, Mail, MapPin, Phone, Send,
  Instagram, Linkedin, Palette, Layers, Image as ImageIcon, Sparkles,
  Layout, Type, Wand2, MonitorSmartphone, Star, ChevronLeft, ChevronRight,
  ArrowUp, Menu, X, ArrowLeft
} from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";
import work8 from "@/assets/work-8.jpg";
import client1 from "@/assets/client-1.jpg";
import client2 from "@/assets/client-2.jpg";
import client3 from "@/assets/client-3.jpg";
import { PortfolioSection } from "@/components/PortfolioSection";

// Pehle se jo imports hain unke saath in new files ko import karein: skills
import aiImage from "@/assets/ai-image.jpg";
import brandIdentity from "@/assets/brand-identity.jpg"; // (ya jo bhi full name ho aapke extension me)
import photoEditing from "@/assets/photo-editing.jpg";
import socialMedia from "@/assets/social-media.jpg";
import typography from "@/assets/typography.jpg";
import uiDesign from "@/assets/ui-design.jpg";


//  services
import logoDesignImg from "@/assets/logo-design.png";
import biImg from "@/assets/bi.jpeg"; // .jpeg hai
import smdImg from "@/assets/smd.jpeg"; // .jpeg hai
import wudImg from "@/assets/wud.jpeg"; // .jpeg hai
import thumbnailImg from "@/assets/thumnail.png";
import bannerImg from "@/assets/banner.jpeg"; // .jpeg hai
import photoEditingServiceImg from "@/assets/photo-editing.png"; 
import aiAssistedImg from "@/assets/AI-Assisted Design.jpeg";


// review section
import { ReviewsSection } from "@/components/ReviewsSection";


export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

/* ----------------------- MODAL / POPUP DATA CONFIGS ----------------------- */
const SKILL_DETAILS: Record<string, { title: string; image: string; description: string }> = {
  "Brand Identity": {
    title: "Brand Identity Design",
    image: brandIdentity,
    description: "Crafting distinct visual identities, logos, color palettes, and brand guidelines to establish a powerful market presence."
  },
  "Photo Editing": {
    title: "Professional Photo Editing",
    image: photoEditing,
    description: "Advanced color grading, retouching, frequency separation, and high-end image manipulation in Photoshop."
  },
  "Social Media Design": {
    title: "Social Media Creatives",
    image: socialMedia,
    description: "Creating high-converting, scroll-stopping social posts, stories, and carousel graphics tailored for audience engagement."
  },
  "UI Design": {
    title: "User Interface Design",
    image: uiDesign,
    description: "Designing sleek, modern, and user-centric web and mobile interfaces that prioritize functionality and aesthetic appeal."
  },
  "Typography": {
    title: "Typography & Layout",
    image: typography,
    description: "Mastering custom lettering, font pairing, and editorial compositions for impactful digital and print graphics."
  },
  "AI Image Editing": {
    title: "AI-Enhanced Artwork",
    image: aiImage,
    description: "Blending generative AI prompt techniques with refined Photoshop art-direction for cutting-edge visual concepts."
  }
};

const SERVICE_DETAILS: Record<string, { title: string; image: string; description: string }> = {
  "Logo Design": {
    title: "Custom Logo Design",
    image: logoDesignImg,
    description: "Memorable and scalable vector logos crafted after deep research into your brand's core values and audience."
  },
  "Brand Identity": {
    title: "Full Brand Identity System",
    image: biImg,
    description: "End-to-end visual branding solutions including typography guides, color systems, stationery, and digital assets."
  },
  "Social Media Design": {
    title: "Engaging Social Creatives",
    image: smdImg,
    description: "Tailor-made graphics for Instagram, LinkedIn, and Facebook designed to capture attention and boost conversion."
  },
  "Website UI Design": {
    title: "Web & Mobile App UI",
    image: wudImg,
    description: "Interactive, clean, and elegant website layouts crafted to enhance user experience and lift conversion rates."
  },
  "Thumbnail Design": {
    title: "High CTR Thumbnails",
    image: thumbnailImg,
    description: "Eye-catching YouTube thumbnails designed using high-contrast typography and expressive visual hierarchy."
  },
  "Banner & Poster": {
    title: "Banners & Print Posters",
    image: bannerImg,
    description: "High-resolution promotional banners, billboards, and event posters optimized for both print and display."
  },
  "Photo Editing": {
    title: "Cinematic Photo Retouching",
    image: photoEditingServiceImg,
    description: "Flawless retouching, object removal, background composition, and tone enhancement for promotional photos."
  },
  "AI-Assisted Design": {
    title: "Next-Gen AI Art Direction",
    image: aiAssistedImg,
    description: "Leveraging state-of-the-art AI tools combined with professional graphic techniques for ultra-realistic visuals."
  }
};

function Index() {
  const { scrollYProgress } = useScroll();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-transparent via-gold to-gold-deep z-[100]"
      />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Services />
      <PortfolioSection />
      <Stats />
      <Testimonials />
      <Contact />
      <ReviewsSection />
      <Footer />
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 z-50 grid h-12 w-12 place-items-center rounded-full glass gold-border text-gold hover:gold-glow transition-shadow"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --------------------------------- NAVBAR --------------------------------- */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className={`glass rounded-full flex items-center justify-between px-5 py-3 ${scrolled ? "gold-glow" : ""}`}>
          <a href="#home" className="flex items-center gap-2 group">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 bg-gradient-to-br from-gold/30 to-transparent font-display text-gold font-semibold">
              SM
            </span>
            <span className="hidden sm:block font-display text-sm tracking-[0.3em] text-muted-foreground group-hover:text-gold transition">
              STUDIO
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="relative px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition"
              >
                <span className="relative z-10">{n.label}</span>
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-soft px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_8px_30px_-8px] shadow-gold/60 hover:scale-105 transition-transform"
          >
            Let's Talk <ArrowUpRight className="h-4 w-4" />
          </a>
          <button className="lg:hidden text-gold" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        <AnimatePresence>
         
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

/* ---------------------------------- HERO ---------------------------------- */
function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-gold/20 blur-[120px] animate-float-slow" />
        <div className="absolute top-1/2 -right-32 h-[600px] w-[600px] rounded-full bg-gold-deep/15 blur-[140px] animate-float-slower" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-amber-500/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, var(--gold) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-[1.15fr_1fr] items-center gap-16 w-full">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs tracking-[0.3em] text-gold uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            Hello, I'm
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-6 font-display text-[15vw] sm:text-7xl lg:text-8xl leading-[0.95] font-semibold"
          >
            <span className="block">Sneh</span>
            <span className="block gold-text italic">Maniya.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-lg text-muted-foreground max-w-lg"
          >
            <span className="text-foreground">Graphic Designer & Photoshop Expert.</span>{" "}
            I design premium visuals that help businesses stand out through creative
            branding, modern graphics, and impactful digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-soft px-7 py-4 text-sm font-medium text-primary-foreground gold-glow hover:scale-[1.03] transition-transform"
            >
              Hire Me
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/resume.pdf"
              download="Sneh_Maniya_Resume.pdf"
              className="inline-flex items-center gap-3 rounded-full gold-border px-7 py-4 text-sm font-medium"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-14 flex items-center gap-8 text-xs tracking-[0.25em] text-muted-foreground uppercase"
          >
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl gold-text not-italic">1+</span>
              <span>Years<br />Experience</span>
            </div>
            <div className="h-10 w-px bg-gold/30" />
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl gold-text not-italic">50+</span>
              <span>Projects<br />Delivered</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
          className="relative mx-auto"
        >
          <div className="relative aspect-square w-[280px] sm:w-[380px] lg:w-[460px]">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, transparent, var(--gold) 30%, transparent 60%, var(--gold-deep) 90%, transparent)",
                mask: "radial-gradient(circle, transparent 66%, black 68%)",
                WebkitMask: "radial-gradient(circle, transparent 66%, black 68%)",
              }}
            />
            <div className="absolute inset-4 rounded-full border border-dashed border-gold/40" />
            <div className="absolute inset-8 rounded-full overflow-hidden gold-glow">
              <img
                src={heroPortrait}
                alt="Sneh Maniya portrait"
                width={1024}
                height={1280}
                className="h-full w-full object-cover"
              />
            </div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -left-6 top-14 glass rounded-2xl px-4 py-3 flex items-center gap-3"
            >
              <Sparkles className="h-4 w-4 text-gold" />
              <div className="text-xs">
                <div className="font-medium">Award Winning</div>
                <div className="text-muted-foreground">Design 2025</div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -right-4 bottom-10 glass rounded-2xl px-4 py-3 flex items-center gap-3"
            >
              <div className="grid h-8 w-8 place-items-center rounded-full bg-gold/20 text-gold">
                <Star className="h-4 w-4" fill="currentColor" />
              </div>
              <div className="text-xs">
                <div className="font-medium">5.0 Rating</div>
                <div className="text-muted-foreground">10+ Clients</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------ SECTION TITLE ------------------------------ */
function SectionTitle({ eyebrow, title, italic, description }: { eyebrow: string; title: string; italic?: string; description?: string }) {
  return (
    <div className="max-w-3xl">
      <FadeUp>
        <div className="inline-flex items-center gap-3 text-xs tracking-[0.35em] uppercase text-gold">
          <span className="h-px w-8 bg-gold" /> {eyebrow}
        </div>
      </FadeUp>
      <FadeUp delay={0.1}>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05]">
          {title} {italic && <span className="gold-text italic">{italic}</span>}
        </h2>
      </FadeUp>
      {description && (
        <FadeUp delay={0.2}>
          <p className="mt-5 text-muted-foreground text-base sm:text-lg max-w-2xl">{description}</p>
        </FadeUp>
      )}
    </div>
  );
}

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------- ABOUT --------------------------------- */
function About() {
  const softwares = ["Photoshop", "Illustrator", "Canva", "Figma"];
  return (
    <section id="about" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <FadeUp>
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden gold-border">
              <img src={work8} alt="About Sneh" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-8 -right-4 lg:-right-8 glass rounded-3xl p-6 w-56 gold-glow">
              <div className="font-display text-5xl gold-text">1+</div>
              <div className="mt-1 text-sm text-muted-foreground">Years crafting premium brand identities</div>
            </div>
            <div className="absolute -top-4 -left-4 glass rounded-2xl p-4 hidden sm:block">
              <div className="text-xs tracking-[0.3em] text-gold uppercase">Based in</div>
              <div className="mt-1 font-display text-xl">India · Remote</div>
            </div>
          </div>
        </FadeUp>

        <div>
          <SectionTitle
            eyebrow="About Me"
            title="Designing brands with"
            italic="soul & precision."
            description="I'm a professional graphic designer with a passion for turning ideas into visual identities that resonate. From luxury logos to scroll-stopping social creatives, I obsess over pixel-perfect craft."
          />

          <div className="mt-10 grid grid-cols-3 gap-3">
            {[
              { n: "1+", l: "Years" },
              { n: "50+", l: "Projects" },
              { n: "10+", l: "Clients" },
            ].map((s) => (
              <FadeUp key={s.l} delay={0.1}>
                <div className="glass rounded-2xl p-5 text-center">
                  <div className="font-display text-3xl gold-text">{s.n}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.2}>
            <div className="mt-10">
              <div className="text-xs uppercase tracking-[0.35em] text-muted-foreground mb-4">Toolkit</div>
              <div className="flex flex-wrap gap-3">
                {softwares.map((s) => (
                  <span key={s} className="glass gold-border rounded-full px-5 py-2 text-sm hover:text-gold transition">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- SKILLS --------------------------------- */
function Skills() {
  const bars = [
    { name: "Photoshop", value: 95 },
    { name: "Illustrator", value: 85 },
    { name: "Canva", value: 100 },
    { name: "Figma", value: 75 },
  ];
  const chips = ["Brand Identity", "Photo Editing", "Social Media Design", "UI Design", "Typography", "AI Image Editing"];
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-28 lg:py-36 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle eyebrow="Skills" title="A refined" italic="creative toolkit." />
        <div className="mt-16 grid lg:grid-cols-2 gap-10">
          <div className="space-y-8">
            {bars.map((b, i) => (
              <SkillBar key={b.name} name={b.name} value={b.value} delay={i * 0.1} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {chips.map((c, i) => (
              <FadeUp key={c} delay={i * 0.05}>
                <div
                  onClick={() => setSelectedSkill(c)}
                  className="group glass rounded-2xl p-5 hover:gold-glow transition-all duration-500 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{c}</span>
                    <ArrowUpRight className="h-4 w-4 text-gold opacity-0 group-hover:opacity-100 transition" />
                  </div>
                  <div className="mt-3 h-1 w-12 bg-gradient-to-r from-gold to-transparent rounded-full" />
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

      {/* SKILL POPUP MODAL */}
      <AnimatePresence>
        {selectedSkill && SKILL_DETAILS[selectedSkill] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSkill(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg glass rounded-3xl p-6 sm:p-8 gold-glow overflow-hidden"
            >
              <button
                onClick={() => setSelectedSkill(null)}
                className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold hover:text-white transition"
              >
                <ChevronLeft className="h-4 w-4" /> Back
              </button>
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden gold-border mb-6">
                <img
                  src={SKILL_DETAILS[selectedSkill].image}
                  alt={SKILL_DETAILS[selectedSkill].title}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="font-display text-2xl font-semibold">{SKILL_DETAILS[selectedSkill].title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {SKILL_DETAILS[selectedSkill].description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function SkillBar({ name, value, delay }: { name: string; value: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <div ref={ref}>
      <div className="flex justify-between items-baseline mb-3">
        <span className="font-display text-xl">{name}</span>
        <span className="text-sm text-gold font-mono">{value}%</span>
      </div>
      <div className="relative h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : {}}
          transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-soft"
          style={{ boxShadow: "0 0 20px color-mix(in oklab, var(--gold) 60%, transparent)" }}
        />
      </div>
    </div>
  );
}

/* --------------------------------- SERVICES -------------------------------- */
function Services() {
  const services = [
    { icon: Palette, title: "Logo Design", desc: "Distinctive marks that carry the essence of your brand." },
    { icon: Layers, title: "Brand Identity", desc: "Complete visual systems built to scale." },
    { icon: ImageIcon, title: "Social Media Design", desc: "Feed-stopping creatives engineered for engagement." },
    { icon: MonitorSmartphone, title: "Website UI Design", desc: "Elegant interfaces that convert visitors into fans." },
    { icon: Sparkles, title: "Thumbnail Design", desc: "Click-worthy thumbnails that drive views." },
    { icon: Layout, title: "Banner & Poster", desc: "Bold print & digital compositions with impact." },
    { icon: Wand2, title: "Photo Editing", desc: "Retouching and manipulation that feels cinematic." },
    { icon: Type, title: "AI-Assisted Design", desc: "Blending AI craft with human-directed art." },
  ];

  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <section id="services" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionTitle eyebrow="Services" title="What I" italic="craft for you." />
          <FadeUp>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm text-gold hover:gap-4 transition-all">
              Start a project <ArrowRight className="h-4 w-4" />
            </a>
          </FadeUp>
        </div>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <FadeUp key={s.title} delay={i * 0.06}>
              <div
                onClick={() => setSelectedService(s.title)}
                className="group relative glass rounded-3xl p-6 h-full overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:gold-glow cursor-pointer"
              >
                <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gold/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl gold-border bg-gold/10 text-gold">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <button className="mt-6 flex items-center gap-2 text-xs text-gold uppercase tracking-widest opacity-80 group-hover:opacity-100 transition">
                    Learn more <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* SERVICE POPUP MODAL */}
      <AnimatePresence>
        {selectedService && SERVICE_DETAILS[selectedService] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg glass rounded-3xl p-6 sm:p-8 gold-glow overflow-hidden"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold hover:text-white transition"
              >
                <ChevronLeft className="h-4 w-4" /> Back
              </button>
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden gold-border mb-6">
                <img
                  src={SERVICE_DETAILS[selectedService].image}
                  alt={SERVICE_DETAILS[selectedService].title}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="font-display text-2xl font-semibold">{SERVICE_DETAILS[selectedService].title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {SERVICE_DETAILS[selectedService].description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ----------------------------------- STATS --------------------------------- */
function Stats() {
  const stats = [
    { n: 50, s: "+", l: "Projects Completed" },
    { n: 10, s: "+", l: "Happy Clients" },
    { n: 1, s: "+", l: "Years Experience" },
    { n: 1, s: "", l: "Design Awards" },
  ];
  return (
    <section className="relative py-24 border-y border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gold/5 via-transparent to-gold/5" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {stats.map((s, i) => (
          <FadeUp key={s.l} delay={i * 0.1}>
            <div className="text-center lg:text-left">
              <div className="font-display text-5xl sm:text-6xl gold-text">
                <Counter to={s.n} />{s.s}
              </div>
              <div className="mt-3 text-xs sm:text-sm uppercase tracking-[0.3em] text-muted-foreground">{s.l}</div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const duration = 1800;
    const step = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / duration, 1);
      setN(Math.floor(p * to));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

/* ------------------------------- TESTIMONIALS ------------------------------ */
const TESTIMONIALS = [
  {
    img: client1, name: "Ariana Ford", role: "Founder · Lunavia Studio",
    text: "Sneh transformed our brand identity into something we genuinely feel proud of. Every deliverable was polished, thoughtful, and delivered ahead of schedule.",
  },
  {
    img: client2, name: "Marcus Reeve", role: "CMO · Northgate Games",
    text: "The game UI work is absolutely world class. The gold-on-black theme he crafted for our HUD elevated the entire launch campaign.",
  },
  {
    img: client3, name: "Elena Ruiz", role: "Creative Director · Voutherly",
    text: "Working with Sneh feels like partnering with a full creative studio. Concept, iteration, execution — all handled with real taste.",
  },
];
function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);
  const t = TESTIMONIALS[i];
  return (
    <section id="testimonials" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionTitle eyebrow="Testimonials" title="Kind words from" italic="brilliant clients." />
        <div className="mt-16 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-[2rem] p-8 sm:p-14 gold-glow"
            >
              <div className="flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4" fill="currentColor" />
                ))}
              </div>
              <p className="mt-6 font-display text-2xl sm:text-3xl leading-snug">"{t.text}"</p>
              <div className="mt-8 flex items-center gap-4">
                <img src={t.img} alt={t.name} width={64} height={64} loading="lazy" className="h-14 w-14 rounded-full object-cover gold-border" />
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  className={`h-1.5 rounded-full transition-all ${k === i ? "w-10 bg-gold" : "w-4 bg-white/20"}`}
                  aria-label={`Testimonial ${k + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => setI((i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="grid h-10 w-10 place-items-center rounded-full glass gold-border text-gold hover:bg-gold/10">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={() => setI((i + 1) % TESTIMONIALS.length)} className="grid h-10 w-10 place-items-center rounded-full glass gold-border text-gold hover:bg-gold/10">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- CONTACT -------------------------------- */
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = "916351210251";
    const text = `*New Inquiry via Portfolio*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Subject:* ${formData.subject}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36 border-t border-white/5">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-20 left-1/4 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle eyebrow="Contact" title="Let's build something" italic="unforgettable." description="Have a project in mind? Drop a message and I'll get back within 24 hours." />
        <div className="mt-16 grid lg:grid-cols-[1fr_1.2fr] gap-8">
          <FadeUp>
            <div className="glass rounded-3xl p-8 h-full flex flex-col gap-6 gold-glow">
              <div>
                <div className="text-xs uppercase tracking-[0.35em] text-gold">Get in touch</div>
                <div className="mt-3 font-display text-2xl">Prefer a direct line?</div>
              </div>
              <div className="space-y-4">
                {/* DIRECT EMAIL CLICK LINK */}
                <a href="mailto:snehmaniya491@gmail.com" className="block hover:opacity-80 transition">
                  <ContactRow icon={Mail} label="Email" value="snehmaniya491@gmail.com" />
                </a>
                {/* DIRECT PHONE CALL / DIALPAD LINK */}
                <a href="tel:+916351210251" className="block hover:opacity-80 transition">
                  <ContactRow icon={Phone} label="WhatsApp / Phone" value="+91 6351210251" />
                </a>
                <ContactRow icon={MapPin} label="Location" value="Gujarat, India · Available worldwide" />
              </div>
              <div className="mt-auto pt-6 border-t border-white/10">
                <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Follow</div>
                <div className="flex gap-3">
                  <a
                    href="https://www.instagram.com/mr_maniya_007_/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="grid h-11 w-11 place-items-center rounded-full glass gold-border text-gold hover:bg-gold hover:text-primary-foreground transition"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sneh-maniya-4aa844302"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="grid h-11 w-11 place-items-center rounded-full glass gold-border text-gold hover:bg-gold hover:text-primary-foreground transition"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href="https://behance.net"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Behance"
                    className="grid h-11 w-11 place-items-center rounded-full glass gold-border text-gold hover:bg-gold hover:text-primary-foreground transition"
                  >
                    <Palette className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <form onSubmit={handleWhatsAppSend} className="glass rounded-3xl p-8 gold-glow space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 focus:border-gold/60 focus:ring-2 focus:ring-gold/20 outline-none px-4 py-3 text-sm transition"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@studio.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 focus:border-gold/60 focus:ring-2 focus:ring-gold/20 outline-none px-4 py-3 text-sm transition"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="Brand identity for a new venture"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 focus:border-gold/60 focus:ring-2 focus:ring-gold/20 outline-none px-4 py-3 text-sm transition"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Message</label>
                <textarea
                  rows={6}
                  required
                  placeholder="Tell me about your project…"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 focus:border-gold/60 focus:ring-2 focus:ring-gold/20 outline-none px-4 py-3 text-sm resize-none transition"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-gold-deep via-gold to-gold-soft py-4 text-sm font-semibold text-primary-foreground gold-glow hover:scale-[1.01] transition-transform"
              >
                Send Message <Send className="h-4 w-4" />
              </button>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="grid h-12 w-12 place-items-center rounded-2xl gold-border bg-gold/10 text-gold shrink-0">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{label}</div>
        <div className="mt-1 font-medium">{value}</div>
      </div>
    </div>
  );
}




/* ---------------------------------- FOOTER --------------------------------- */
/* ---------------------------------- FOOTER --------------------------------- */
function Footer() {
  const designerWhatsApp = "919638330214";
  const message = encodeURIComponent("Hi Priyanshi, I saw your design work on Sneh Maniya's portfolio!");

  return (
    <footer className="relative py-12 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Sneh Maniya Studio. All rights reserved.</div>
        
        {/* Web Designer Credits with WhatsApp Link */}
        <div className="flex items-center gap-2">
          <span>Web Designed by <strong className="text-foreground font-medium">Priyanshi Pansuriya</strong></span>
          <a
            href={`https://wa.me/${designerWhatsApp}?text=${message}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Contact Priyanshi Pansuriya on WhatsApp"
            className="inline-flex items-center justify-center h-8 w-8 rounded-full glass gold-border text-gold hover:bg-gold hover:text-primary-foreground transition-all ml-1"
            title="Contact Designer"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>

        <div className="flex items-center gap-6">
          <a href="#home" className="hover:text-gold transition">Back to top</a>
        </div>
      </div>
    </footer>
  );
}