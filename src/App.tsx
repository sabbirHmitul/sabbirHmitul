import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Brain, BookOpen, Briefcase, ChevronLeft, ChevronRight, Droplets, Facebook, ExternalLink, Flame, GraduationCap, Layers,
  Linkedin, Mail, MapPin, Menu, Mic, Recycle, Twitter, Wind, X, Youtube, Github, Users, FileText,
} from 'lucide-react';
import {
  banners, conferences, education, experience, interests, links, memberships, profile, publications, skills,
} from './data';

const nav = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const iconMap: Record<string, ReactNode> = {
  droplets: <Droplets className="w-6 h-6" />,
  wind: <Wind className="w-6 h-6" />,
  recycle: <Recycle className="w-6 h-6" />,
  layers: <Layers className="w-6 h-6" />,
  flame: <Flame className="w-6 h-6" />,
  brain: <Brain className="w-6 h-6" />,
};

const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`max-w-6xl mx-auto px-5 sm:px-8 ${className}`}>{children}</div>
);

const SectionTitle = ({ kicker, title }: { kicker: string; title: string }) => (
  <div className="mb-10">
    <p className="text-brand-dark font-semibold uppercase tracking-widest text-xs mb-2">{kicker}</p>
    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{title}</h2>
    <div className="mt-4 h-1 w-16 rounded-full bg-accent" />
  </div>
);

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

// Simple text badges for academic profiles (lucide has no Scholar/RG icons)
const TextIcon = ({ t }: { t: string }) => <span className="text-[13px] font-bold leading-none">{t}</span>;

const socials = [
  { name: 'Google Scholar', href: links.scholar, icon: <GraduationCap className="w-5 h-5" /> },
  { name: 'ResearchGate', href: links.researchgate, icon: <TextIcon t="RG" /> },
  { name: 'LinkedIn', href: links.linkedin, icon: <Linkedin className="w-5 h-5" /> },
  { name: 'GitHub', href: links.github, icon: <Github className="w-5 h-5" /> },
  { name: 'YouTube', href: links.youtube, icon: <Youtube className="w-5 h-5" /> },
  { name: 'X / Twitter', href: links.twitter, icon: <Twitter className="w-5 h-5" /> },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const solid = scrolled || open;
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${solid ? 'bg-navy shadow-sm' : 'bg-navy'}`}>
      <Container className="flex items-center justify-between h-16">
        <a href="#home" className={`font-heading font-bold text-lg text-white`}>
          Sabbir H Mitul
        </a>
        <nav className="hidden md:flex items-center gap-7">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={`text-sm font-medium hover:text-accent transition-colors text-white`}>
              {n.label}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="text-sm font-semibold px-4 py-2 rounded-sm bg-brand text-white hover:bg-brand-dark">
            Get in touch
          </a>
        </nav>
        <button className={`md:hidden text-white`} onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      {open && (
        <div className="md:hidden bg-navy border-t border-white/15">
          <Container className="py-3 flex flex-col">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="py-3 text-white font-medium border-b border-white/15 last:border-0">
                {n.label}
              </a>
            ))}
          </Container>
        </div>
      )}
    </header>
  );
}

function Slider() {
  const [i, setI] = useState(0);
  const n = banners.length;
  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [n, i]);
  if (!n) return null;
  return (
    <section id="home" className="relative w-full bg-navy overflow-hidden h-[220px] sm:h-auto sm:aspect-[3/1] lg:aspect-auto lg:h-[min(560px,calc(100vh-64px))]">
      {banners.map((b, k) => (
        <img key={b.src} src={b.src} alt={b.alt} loading={k === 0 ? 'eager' : 'lazy'}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${k === i ? 'opacity-100' : 'opacity-0'}`} />
      ))}
      {n > 1 && (
        <>
          <button aria-label="Previous slide" onClick={() => setI((i - 1 + n) % n)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-navy/70 text-white flex items-center justify-center hover:bg-brand">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button aria-label="Next slide" onClick={() => setI((i + 1) % n)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-navy/70 text-white flex items-center justify-center hover:bg-brand">
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 inset-x-0 flex justify-center gap-2">
            {banners.map((b, k) => (
              <button key={b.src} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)}
                className={`h-2 rounded-sm transition-all ${k === i ? 'w-8 bg-accent' : 'w-2 bg-white/80'}`} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function JoinWith() {
  const personal = [
    { name: 'Facebook', href: links.facebook, el: <Facebook className="w-6 h-6 text-[#1877F2]" fill="#1877F2" stroke="white" strokeWidth={1.2} /> },
    { name: 'YouTube', href: links.youtube, el: <Youtube className="w-6 h-6 text-[#FF0000]" /> },
    { name: 'ResearchGate', href: links.researchgate, el: <span className="font-serif font-bold text-[#00CCBB] text-lg leading-none">R<sup className="text-[10px]">G</sup></span> },
    { name: 'Google Scholar', href: links.scholar, el: <GraduationCap className="w-6 h-6 text-[#4285F4]" /> },
  ];
  return (
    <section className="bg-accent overflow-hidden">
      <Container className="grid md:grid-cols-12 items-center gap-8 pt-12 md:pt-0">
        <div className="md:col-span-7 md:py-16">
          <p className="text-white text-xl">Join with</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white leading-tight">
            Research, Innovation Team:{' '}
            <a href={links.risy} target="_blank" rel="noopener noreferrer" title="Visit RISY Lab website"
              className="inline-flex items-center gap-2 whitespace-nowrap text-[#EC4899] hover:underline underline-offset-4">
              RISY Lab <ExternalLink className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
            </a>
          </h2>
          <p className="mt-8 font-semibold text-white">Explore my personal:</p>
          <div className="mt-4 flex gap-3">
            {personal.map((p) => (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" aria-label={p.name} title={p.name}
                className="w-11 h-11 rounded-sm bg-white flex items-center justify-center hover:-translate-y-0.5 transition-transform shadow-sm">
                {p.el}
              </a>
            ))}
          </div>
        </div>
        <div className="md:col-span-5 relative flex justify-center items-end self-end h-[300px] sm:h-[340px]">
          <svg viewBox="0 0 320 260" className="absolute bottom-6 w-[310px] sm:w-[360px]" aria-hidden="true">
            <polygon points="225,14 300,236 22,206" fill="#002E5C" stroke="#FFFFFF" strokeWidth="7" strokeLinejoin="round" />
          </svg>
          <img src="/img/sabbir-cutout.webp" alt={profile.name} className="relative h-[92%] w-auto object-contain object-bottom drop-shadow-xl" />
        </div>
      </Container>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20">
      <Container className="grid md:grid-cols-12 gap-12">
        <motion.div {...fadeUp} className="md:col-span-7">
          <SectionTitle kicker="About me" title="Research with real-world impact" />
          <div className="space-y-4 text-slate-600 leading-relaxed text-[17px]">
            {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="rounded-md bg-brand-light/60 p-5 text-center">
                <p className="text-3xl font-bold text-brand-dark font-heading">{s.value}</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div {...fadeUp} className="md:col-span-5 space-y-6">
          <div className="rounded-lg border border-slate-200 p-6">
            <h3 className="flex items-center gap-2 font-semibold text-slate-900 mb-4"><GraduationCap className="w-5 h-5 text-brand" /> Education</h3>
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.degree}>
                  <p className="font-semibold text-slate-800">{e.degree}</p>
                  <p className="text-sm text-slate-500">{e.school}</p>
                  {e.note && <p className="text-sm text-slate-500 italic mt-1">{e.note}</p>}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 p-6">
            <h3 className="flex items-center gap-2 font-semibold text-slate-900 mb-4"><Users className="w-5 h-5 text-brand" /> Memberships</h3>
            <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
              {memberships.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function Research() {
  return (
    <section id="research" className="py-20 bg-white border-y border-slate-100">
      <Container>
        <SectionTitle kicker="Research interests" title="What I work on" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {interests.map((it, i) => (
            <motion.div key={it.title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group rounded-lg bg-white p-7 border border-slate-200 hover:border-brand hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-md bg-brand-light text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                {iconMap[it.icon]}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{it.title}</h3>
              <p className="mt-2 text-slate-600 text-[15px] leading-relaxed">{it.text}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-12">
          <h3 className="font-semibold text-slate-900 mb-4">Skills & methods</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="px-4 py-2 rounded-full bg-white border border-slate-200 text-sm text-slate-700">{s}</span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Publications() {
  return (
    <section id="publications" className="py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle kicker="Publications" title="Journal articles" />
          <a href={links.scholar} target="_blank" rel="noopener noreferrer" className="mb-10 inline-flex items-center gap-2 text-brand-dark font-semibold hover:underline">
            Google Scholar <ExternalLink className="w-4 h-4" />
          </a>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {publications.map((p, i) => (
            <motion.a key={p.title} href={p.url} target="_blank" rel="noopener noreferrer" {...fadeUp} transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="group flex gap-5 rounded-lg border border-slate-200 p-5 hover:border-brand hover:shadow-lg transition-all bg-white">
              {p.image && (
                <img src={p.image} alt="" loading="lazy" className="hidden sm:block w-28 h-28 shrink-0 rounded-md object-contain bg-white border border-slate-100" />
              )}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {p.year && <span className="text-xs font-semibold text-slate-500">{p.year}</span>}
                  {p.tag && <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-navy">{p.tag}</span>}
                  {p.role && <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-brand-light text-brand-dark">{p.role}</span>}
                </div>
                <h3 className="font-semibold text-slate-900 leading-snug group-hover:text-brand-dark transition-colors">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-500 italic">{p.venue}</p>
                {p.doi && <p className="mt-1 text-xs text-slate-400 break-all">DOI: {p.doi}</p>}
              </div>
            </motion.a>
          ))}
        </div>

        <h3 className="mt-16 mb-6 flex items-center gap-2 text-2xl font-bold text-slate-900"><Mic className="w-6 h-6 text-brand" /> Conference papers</h3>
        <ol className="space-y-4">
          {conferences.map((c) => (
            <li key={c.title} className="rounded-md bg-white p-5 border border-slate-100">
              <p className="font-medium text-slate-800">
                {c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand-dark">{c.title}</a> : c.title}
              </p>
              <p className="text-sm text-slate-500 mt-1">{c.venue}, {c.year}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-20 bg-white border-y border-slate-100">
      <Container>
        <SectionTitle kicker="Experience" title="Where I work and lead" />
        <div className="relative border-l-2 border-brand/30 ml-3 space-y-8">
          {experience.map((e, i) => (
            <motion.div key={e.role + e.org} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.04 }} className="relative pl-8">
              <span className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-white border-4 border-brand" />
              <div className="rounded-md bg-white p-6 border border-slate-200">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-slate-900 flex items-center gap-2"><Briefcase className="w-4 h-4 text-brand" /> {e.role}</h3>
                  {'period' in e && e.period && <span className="text-xs font-medium text-slate-500">{e.period}</span>}
                </div>
                <p className="text-brand-dark font-medium text-sm mt-1">
                  {e.url ? <a href={e.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{e.org}</a> : e.org}
                </p>
                <p className="text-slate-600 text-[15px] mt-2">{e.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20">
      <Container>
        <div className="rounded-md bg-navy text-white p-10 md:p-14 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">Let's collaborate</h2>
            <p className="mt-4 text-white leading-relaxed">
              I welcome conversations about PhD positions, research assistantships and collaborations in environmental science and engineering.
            </p>
            <p className="mt-4 text-white">
              See also my research team, <a href={links.risy} target="_blank" rel="noopener noreferrer" className="underline font-semibold text-accent">RISY Lab</a>.
            </p>
          </div>
          <div className="space-y-4">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-4 rounded-sm bg-white/5 border border-white/20 p-5 hover:bg-white/20">
              <Mail className="w-6 h-6 text-accent" />
              <span className="font-medium break-all">{profile.email}</span>
            </a>
            <div className="flex items-center gap-4 rounded-sm bg-white/5 border border-white/20 p-5">
              <MapPin className="w-6 h-6 text-accent" />
              <span className="font-medium">{profile.location}</span>
            </div>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-sm bg-white/5 border border-white/20 p-5 hover:bg-white/20">
              <Linkedin className="w-6 h-6 text-accent" />
              <span className="font-medium">linkedin.com/in/sabbirhmitul</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 border-t border-slate-200">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} {profile.fullName}</p>
        <div className="flex gap-4">
          {socials.slice(0, 4).map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-brand-dark">{s.name}</a>
          ))}
        </div>
      </Container>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Slider />
        <JoinWith />
        <About />
        <Research />
        <Publications />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
