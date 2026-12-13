import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Brain, BookOpen, Briefcase, Camera, ChevronLeft, Factory, Fish, FlaskConical, Fuel, ChevronRight, Droplets, Facebook, ExternalLink, Flame, GraduationCap, Layers,
  Linkedin, Mail, Menu, Mic, Recycle, Twitter, Wind, X, Youtube, Github, Users, FileText,
} from 'lucide-react';
import {
  bannerPhotos, banners, challenges, education, experience, interests, links, memberships, profile,
} from './data';

const nav = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const challengeIcons: Record<string, ReactNode> = {
  fish: <Fish className="w-6 h-6" />,
  fuel: <Fuel className="w-6 h-6" />,
  lab: <FlaskConical className="w-6 h-6" />,
};

const iconMap: Record<string, ReactNode> = {
  droplets: <Droplets className="w-6 h-6" />,
  wind: <Wind className="w-6 h-6" />,
  recycle: <Recycle className="w-6 h-6" />,
  layers: <Layers className="w-6 h-6" />,
  flame: <Flame className="w-6 h-6" />,
  brain: <Brain className="w-6 h-6" />,
  factory: <Factory className="w-6 h-6" />,
};

const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`max-w-6xl mx-auto px-5 sm:px-8 ${className}`}>{children}</div>
);

const SectionTitle = ({ kicker, title, kickerClass = 'text-xs', titleClass = 'text-3xl sm:text-4xl', className = 'mb-6 md:mb-10', light = false }: { kicker: string; title: string; kickerClass?: string; titleClass?: string; className?: string; light?: boolean }) => (
  <div className={className}>
    <p className={`${light ? 'text-white' : 'text-brand-dark'} font-semibold uppercase tracking-widest mb-2 ${kickerClass}`}>{kicker}</p>
    <h2 className={`${titleClass} font-bold ${light ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
    <div className={`mt-4 h-1 w-16 rounded-full ${light ? 'bg-white' : 'bg-accent'}`} />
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
        <a href="/" title="Reload home page" className="font-heading font-bold text-[23px] text-white">
          Sabbir H Mitul
        </a>
        <nav className="hidden md:flex items-center gap-7">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={`text-sm font-medium hover:text-accent transition-colors text-white`}>
              {n.label}
            </a>
          ))}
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

// Text on top of the banner. The area lines flip up from below every 3 seconds.
function BannerText() {
  const areas = profile.bannerAreas;
  const [shown, setShown] = useState(false);
  const [k, setK] = useState(0);
  // Box appears 2 seconds after the page loads
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 2000);
    return () => clearTimeout(t);
  }, []);
  // Area lines flip up every 3 seconds once the box is visible
  useEffect(() => {
    if (!shown) return;
    const t = setInterval(() => setK((x) => (x + 1) % areas.length), 3000);
    return () => clearInterval(t);
  }, [shown, areas.length]);
  return (
    <div className="absolute inset-0 z-10 flex items-center pointer-events-none">
      <Container className="w-full">
        <AnimatePresence>
          {shown && (
            <motion.div initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block bg-navy/70 rounded-sm px-4 py-3 sm:px-6 sm:py-5 lg:px-7 lg:py-6 text-white text-left">
              <h1 className="font-heading font-bold text-xl sm:text-[28px] lg:text-[38px] leading-tight whitespace-nowrap">{profile.bannerTitle}</h1>
              <p className="mt-2 sm:mt-4 font-heading font-semibold uppercase tracking-[0.2em] text-[11px] sm:text-sm text-accent">Area</p>
              <div className="mt-1.5 h-0.5 w-14 sm:w-20 bg-white" />
              {/* w-0 min-w-full: the box is only as wide as the title; long areas wrap to 2 lines */}
              <div className="relative w-0 min-w-full mt-2 sm:mt-3 h-[2.6em] overflow-hidden text-sm sm:text-lg lg:text-[22px] font-medium [perspective:600px]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p key={k}
                    initial={{ y: '100%', rotateX: -80, opacity: 0 }}
                    animate={{ y: '0%', rotateX: 0, opacity: 1 }}
                    exit={{ y: '-100%', rotateX: 80, opacity: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="absolute inset-x-0 top-0 leading-[1.3] origin-bottom">
                    {areas[k]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </div>
  );
}

// tile positions (% of the grid box): 1 = top left, 2 = top right, 3 = bottom left, 4 = bottom right
const gridTilePos: CSSProperties[] = [
  { left: '-6%', top: '-7.8%', width: '54.5%', height: '55.9%' },
  { left: '51.5%', top: '3.9%', width: '45.5%', height: '44.2%' },
  { left: '-20.25%', top: '51.9%', width: '68.75%', height: '59.9%' },
  { left: '51.5%', top: '51.9%', width: '48.5%', height: '48.1%' },
];

// 2 x 2 photo grid shown on the right side of the banner
function BannerGrid({ active }: { active: boolean }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 2000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="hidden lg:flex absolute inset-0 z-10 items-center pointer-events-none">
      <Container className="w-full flex justify-end">
        <AnimatePresence>
          {shown && active && (
            <motion.div key="grid" initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, transition: { duration: 0.5 } }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[330px] xl:w-[400px] aspect-[400/309]">
              {bannerPhotos.map((ph, i) => (
                // photos 1 and 4 reach the outer corners; photos 2 and 3 sit slightly inset
                <div key={i} style={gridTilePos[i]}
                  className={`absolute rounded-md overflow-hidden border-[3px] border-white bg-brand-light ${i === 0 || i === 3 ? 'shadow-2xl z-10' : 'shadow-lg'}`}>
                  {ph.src ? (
                    <img src={ph.src} alt={ph.alt} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-brand/70">
                      <Camera className="w-6 h-6" />
                      <span className="text-[11px] font-semibold uppercase tracking-wider">{ph.alt}</span>
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </div>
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
    <section id="home" className="relative w-full bg-navy overflow-hidden h-[260px] sm:h-auto sm:aspect-[3/1] lg:aspect-auto lg:h-[min(560px,calc(100vh-64px))]">
      {banners.map((b, k) => (
        <img key={b.src} src={b.src} alt={b.alt} loading={k === 0 ? 'eager' : 'lazy'}
          className={`absolute inset-0 w-full h-full object-cover object-[39%_50%] transition-opacity duration-700 ${k === i ? 'opacity-100' : 'opacity-0'}`} />
      ))}
      <BannerText />
      {/* photo grid only on the second banner */}
      <BannerGrid active={i === 1} />
      {n > 1 && (
        <>
          {/* arrows sit with the dots at the bottom so they never cover the text box or photo grid */}
          <div className="absolute bottom-3 inset-x-0 z-20 flex items-center justify-center gap-3">
            <button aria-label="Previous slide" onClick={() => setI((i - 1 + n) % n)}
              className="w-8 h-8 rounded-sm bg-navy/70 text-white flex items-center justify-center hover:bg-brand">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              {banners.map((b, k) => (
                <button key={b.src} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)}
                  className={`h-2 rounded-sm transition-all ${k === i ? 'w-8 bg-accent' : 'w-2 bg-white/80'}`} />
              ))}
            </div>
            <button aria-label="Next slide" onClick={() => setI((i + 1) % n)}
              className="w-8 h-8 rounded-sm bg-navy/70 text-white flex items-center justify-center hover:bg-brand">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </section>
  );
}

// Original brand logos (simple-icons / Bootstrap Icons paths), drawn in white
const BrandIcon = ({ d, vb = 24 }: { d: string; vb?: number }) => (
  <svg viewBox={`0 0 ${vb} ${vb}`} className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
);
const brand = {
  linkedin: { vb: 16, d: 'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z' },
  facebook: { vb: 24, d: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z' },
  youtube: { vb: 24, d: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
  scholar: { vb: 24, d: 'M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z' },
};

const RisyMark = () => (
  <svg viewBox="0 0 26 24" className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" aria-hidden="true">
    <polygon points="1,1 25,1 13,12.5" fill="#FFDE59" />
    <polygon points="13,12.5 23,22.5 3,22.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
  </svg>
);

function JoinWith() {
  const personal = [
    { name: 'LinkedIn', href: links.linkedin, ...brand.linkedin },
    { name: 'Facebook', href: links.facebook, ...brand.facebook },
    { name: 'YouTube', href: links.youtube, ...brand.youtube },
    { name: 'Google Scholar', href: links.scholar, ...brand.scholar },
  ];
  const label = 'font-heading font-semibold text-navy text-lg sm:text-xl';
  return (
    <section className="bg-white overflow-hidden">
      <Container className="grid md:grid-cols-12 items-center lg:items-stretch gap-6 md:gap-12 pt-7 md:pt-0">
        {/* PC: top of text lines up with top of photo, icons line up with bottom of photo frame */}
        <div className="md:col-span-7 md:pt-10 md:pb-14 min-w-0 lg:flex lg:flex-col lg:justify-between">
          <div>
          <p className={label}>Join with</p>
          <h2 className="mt-3 lg:mt-2 xl:mt-3 text-[4.8vw] md:text-[2.7vw] xl:text-[32px] font-bold text-slate-900 leading-tight whitespace-nowrap">Young Research &amp; Innovation Team</h2>
          <a href={links.risy} target="_blank" rel="noopener noreferrer" title="Visit RISY Lab website"
            className="mt-4 lg:mt-3 xl:mt-4 inline-flex items-center gap-2.5 rounded-md bg-[#EC038D] px-4 py-2.5 shadow-md hover:brightness-110 hover:-translate-y-0.5 transition-all">
            <RisyMark />
            <span className="font-heading font-bold text-[4.2vw] md:text-[2vw] xl:text-[24px] leading-none">
              <span className="text-[#FFFEF4]">RISY</span> <span className="text-[#FFDE59]">Lab</span>
            </span>
            <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFFEF4]" strokeWidth={2.5} />
          </a>
          </div>
          <div>
          <p className={`mt-6 lg:mt-2 xl:mt-5 ${label}`}>Explore my personal:</p>
          <div className="mt-4 flex gap-3">
            {personal.map((p) => (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" aria-label={p.name} title={p.name}
                className="w-11 h-11 rounded-md bg-navy text-white flex items-center justify-center hover:bg-brand hover:-translate-y-0.5 transition-all">
                <BrandIcon d={p.d} vb={p.vb} />
              </a>
            ))}
          </div>
          </div>
        </div>
        <div className="md:col-span-5 pb-10 md:pt-10 md:pb-14">
          <a href={links.risy} target="_blank" rel="noopener noreferrer" className="relative block mr-3 mb-3">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-md bg-navy" />
            <img src="/img/risy-team.webp" alt="RISY Lab research team in the lab" loading="lazy"
              className="relative w-full aspect-[5/3] object-cover object-center rounded-md border-4 border-white shadow-lg" />
          </a>
        </div>
      </Container>
    </section>
  );
}

// Shows the thumbnail first and loads the YouTube player only on click.
// Faster page load, and no player error box before the visitor presses play.
function VideoEmbed({ id }: { id: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div>
      <div className="relative w-full aspect-video rounded-md overflow-hidden shadow-lg bg-navy">
        {play ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title="Sabbir H Mitul on Jamuna TV"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlay(true)} aria-label="Play video" className="group absolute inset-0 w-full h-full">
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="Video thumbnail" loading="lazy"
              className="w-full h-full object-cover" />
            <span className="absolute inset-0 bg-navy/20 group-hover:bg-navy/10 transition-colors" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-14 rounded-xl bg-[#FF0000] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white ml-1" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="pb-10 md:pb-14">
      <Container className="grid xl:grid-cols-12 gap-6 md:gap-8 xl:gap-14 items-center">
        <motion.div {...fadeUp} className="xl:col-span-7">
          <VideoEmbed id={profile.videoId} />
        </motion.div>
        <motion.div {...fadeUp} className="xl:col-span-5">
          <SectionTitle kicker="About me" title="Research with real-world impact" kickerClass="text-sm" titleClass="text-[28px] sm:text-[32px]" />
          <p className="text-slate-600 leading-relaxed text-[17px] text-justify">
            {profile.goal}{' '}
            <a href={`https://www.youtube.com/watch?v=${profile.videoId}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-brand-dark underline underline-offset-2 hover:text-brand whitespace-nowrap">
              Watch on YouTube <ExternalLink className="w-4 h-4" />
            </a>
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

function SkillTags({ skills, icon, compact = false }: { skills: string[]; icon?: ReactNode; compact?: boolean }) {
  return (
    <div className="mt-4">
      <div className="flex items-center gap-2.5">
        {icon && (
          <span className="w-8 h-8 shrink-0 rounded-md bg-brand-light text-brand flex items-center justify-center [&>svg]:w-[18px] [&>svg]:h-[18px] group-hover:bg-brand group-hover:text-white transition-colors">
            {icon}
          </span>
        )}
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-dark">Skills &amp; Methods</p>
      </div>
      <div className={`mt-1.5 h-0.5 w-12 bg-accent ${icon ? 'ml-[42px]' : ''}`} />
      <div className={`mt-3 flex flex-wrap ${compact ? 'gap-1.5' : 'gap-2'}`}>
        {skills.map((sk) => (
          <span key={sk} className={`rounded-full bg-white border border-slate-200 text-slate-700 ${compact ? 'px-2.5 py-1 text-[12.5px]' : 'px-3 py-1.5 text-[13px]'}`}>{sk}</span>
        ))}
      </div>
    </div>
  );
}

function Research() {
  return (
    <section id="research" className="py-10 md:py-14 bg-accent">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-4 mb-6 md:mb-10">
          <SectionTitle kicker="Research and achievement" title="What I have done" kickerClass="text-sm" titleClass="text-[28px] sm:text-[32px]" className="" light />
          <a href={links.scholar} target="_blank" rel="noopener noreferrer" className="self-start md:self-auto inline-flex items-center gap-2 text-white font-semibold hover:underline leading-none">
            Google Scholar <ExternalLink className="w-4 h-4" />
          </a>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {interests.map((it, i) => (
            <motion.div key={it.title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group rounded-lg bg-white overflow-hidden border border-white hover:shadow-xl transition-all ${interests.length % 2 === 1 && i === interests.length - 1 ? 'md:col-span-2' : ''}`}>
              {it.image && (
                <div className="aspect-[3/2] overflow-hidden border-b border-slate-100 bg-white">
                  <img src={it.image} alt={it.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                </div>
              )}
              <div className={`px-5 pb-5 sm:px-6 sm:pb-6 ${it.image ? 'pt-4' : 'pt-5 sm:pt-6'}`}>
              <h3 className="text-lg font-semibold text-slate-900">{it.title}</h3>
              {it.link && (
                <a href={it.link.url} target="_blank" rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-dark underline underline-offset-2 hover:text-brand">
                  {it.link.label} <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}
              {it.skills ? (
                <SkillTags skills={it.skills} icon={iconMap[it.icon]} compact />
              ) : (
                <p className="mt-2 text-slate-600 text-[15px] leading-relaxed">{it.text}</p>
              )}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Challenges() {
  return (
    <section id="challenges" className="pt-[35px] pb-10 md:pt-[51px] md:pb-14">
      <Container>
        <SectionTitle kicker="Challenges taken" title="What I am doing" kickerClass="text-sm" titleClass="text-[28px] sm:text-[32px]" />
        <div className="grid md:grid-cols-3 gap-6">
          {challenges.map((c, i) => {
            const card = (
              <>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-md bg-brand-light text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                      {challengeIcons[c.icon]}
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-dark">
                      <span className="w-2 h-2 rounded-full bg-accent animate-pulse" /> Ongoing
                    </span>
                  </div>
                  <span className="font-heading text-4xl font-bold text-slate-100">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-slate-900 leading-snug">{c.title}</h3>
                {c.skills && <SkillTags skills={c.skills} compact />}
              </>
            );
            const cls = 'group block h-full rounded-lg bg-white p-5 sm:p-6 border border-slate-200 border-t-4 border-t-brand hover:shadow-lg transition-all';
            return (
              <motion.div key={c.title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }}>
                {c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer" className={cls}>{card}</a> : <div className={cls}>{card}</div>}
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="pb-10 md:pb-14 bg-white">
      <Container>
        <SectionTitle kicker="Experience" title="Experience & education" />
        <div className="relative border-l-2 border-brand/30 ml-3 space-y-8">
          {experience.map((e, i) => (
            <motion.div key={e.role + e.org} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.04 }} className="relative pl-8">
              <span className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-white border-4 border-brand" />
              <div className="rounded-md bg-white p-6 border border-slate-200">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-slate-900 flex items-center gap-2"><Briefcase className="w-4 h-4 text-brand" /> {e.role}</h3>
                  {e.period && <span className="text-xs font-medium text-slate-500">{e.period}</span>}
                </div>
                <p className="text-brand-dark font-medium text-sm mt-1">
                  {e.url ? <a href={e.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{e.org}</a> : e.org}
                </p>
                <p className="text-slate-600 text-[15px] mt-2">{e.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 md:mt-12 grid md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-slate-200 p-6 bg-white">
            <h3 className="flex items-center gap-2 font-semibold text-slate-900 mb-4"><GraduationCap className="w-5 h-5 text-brand" /> Education</h3>
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.degree}>
                  <p className="font-semibold text-slate-800">{e.degree}</p>
                  <p className="text-sm text-slate-500">{e.school}</p>
                  {e.note && (
                    <p className="text-sm text-slate-500 italic mt-1">
                      {e.note}{' '}
                      {e.noteUrl && (
                        <a href={e.noteUrl} target="_blank" rel="noopener noreferrer"
                          className="not-italic inline-flex items-center gap-1 font-semibold text-brand-dark underline underline-offset-2 hover:text-brand whitespace-nowrap">
                          Published <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 p-6 bg-white">
            <h3 className="flex items-center gap-2 font-semibold text-slate-900 mb-4"><Users className="w-5 h-5 text-brand" /> Memberships</h3>
            <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
              {memberships.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="pb-10 md:pb-14">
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
            <a href={`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
              className="flex items-center gap-4 rounded-sm bg-white/5 border border-white/20 p-5 hover:bg-white/20">
              {/* WhatsApp logo (simple-icons) */}
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#25D366] shrink-0" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              <span className="font-medium">{profile.whatsapp}</span>
            </a>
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
  useEffect(() => {
    if (window.location.hash) history.replaceState(null, '', window.location.pathname);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a');
      const href = a?.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const el = href === '#home' || href === '#' ? document.body : document.getElementById(href.slice(1));
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (href === '#home' || href === '#') window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Slider />
        <JoinWith />
        <About />
        <Research />
        <Challenges />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
