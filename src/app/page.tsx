import { Fragment } from "react";
import Image from "next/image";
import Preloader from "@/components/Preloader";
import ClientEffects from "@/components/ClientEffects";
import Gallery from "@/components/Gallery";
import ProjectList from "@/components/ProjectList";
import ExperienceList from "@/components/ExperienceList";
import { Counter, MotionRoot } from "@/components/motion";
import { CardArt, JourneyArt, TREE_LINE } from "@/components/journey/art";
import Polaroid from "@/components/Polaroid";
import { chapterPhotos, chapters, contact, hero, impact, site } from "@/data/content";

const NAV = [
  { label: "Story", href: "#journey" },
  { label: "Impact", href: "#impact" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function Arrow() {
  return (
    <svg className="arr" viewBox="0 0 24 17" aria-hidden="true">
      <path d="M1 8.5 C 8 7.5, 15 9.5, 22 8.5 M16 2.5 L22.5 8.5 L16 14.5" />
    </svg>
  );
}

function Button({ href, children, variant = "primary", external }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost"; external?: boolean }) {
  return (
    <a className={`btn2 ${variant}`} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
      <Arrow />
    </a>
  );
}

/** Wavy terracotta rule under section headings; draws itself when scrolled to. */
function Rule() {
  return (
    <svg className="rule" viewBox="0 0 720 40" preserveAspectRatio="none" aria-hidden="true">
      <path className="draw-on-view" pathLength={1} d="M2 22 C 90 10, 160 32, 250 20 S 420 8, 520 22 S 660 30, 718 18" />
    </svg>
  );
}

type Pin = { src: string; caption: string; rot: number; position?: string };

/** Section heading; optional pinned photos float to its right on wide screens. */
function SectionHead({ kick, title, lead, pins }: { kick: string; title: string; lead?: string; pins?: Pin[] }) {
  return (
    <header className={`sec-head ${pins ? "with-pins" : ""}`}>
      <div>
        <p className="kick rv">{kick}</p>
        <h2 className="h2 rv">{title}</h2>
        {lead && <p className="lead rv">{lead}</p>}
        <Rule />
      </div>
      {pins && (
        <div className="pins rv" aria-hidden="true">
          {pins.map((p, i) => (
            <Polaroid key={p.src} src={p.src} caption={p.caption} rot={p.rot} position={p.position} className={`pin-${i}`} sizes="260px" />
          ))}
        </div>
      )}
    </header>
  );
}

export default function Home() {
  return (
    <MotionRoot>
      <Preloader />
      <ClientEffects />
      <div className="root">
        {/* HEADER */}
        <a href="#top" className="logo-top">
          {site.name}
          <svg viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1 6 C 50 3, 100 8, 150 5 S 190 4, 199 6" />
          </svg>
        </a>
        <nav className="topnav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <button className="menu-btn" aria-expanded="false" aria-controls="mnav">
          <span className="mb-label">Menu</span>
          <span className="mb-lines" aria-hidden="true" />
        </button>
        <nav id="mnav" className="mnav" aria-label="Main">
          <div className="mnav-in">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
          </div>
        </nav>

        <main id="top">
          {/* HERO */}
          <section className="hero">
            <div className="hstage wrap">
              <div className="htext">
                <p className="ht h-kick">
                  {hero.eyebrow.map((w, i) => (
                    <Fragment key={w}>
                      <span className="hgrp">
                        {i > 0 && <span className="hsep">· </span>}
                        <span className="hw">{w}</span>
                      </span>{" "}
                    </Fragment>
                  ))}
                </p>
                <h1 className="ht h-title">
                  <span className="h1a">Empowering young people</span> <span className="h1b">to lead change.</span>
                </h1>
                <p className="ht2 h-tag">{hero.intro}</p>
                <div className="ht2 hero-cta">
                  <Button href="#journey">Read my story</Button>
                  <Button href="#contact" variant="ghost">Get in touch</Button>
                </div>
              </div>
              <div className="hero-art hf">
                <span className="hero-disc pulse" aria-hidden="true" />
                <figure className="arch hero-arch">
                  <Image src={hero.portrait} alt="Portrait of Bikash Sah" fill priority sizes="(min-width: 760px) 420px, 80vw" className="hero-zoom" />
                </figure>
                <span className="tag hero-tag">Janakpur, Nepal</span>
              </div>
            </div>
            <div className="scroll-cue" aria-hidden="true">
              <span>Scroll</span>
              <span className="cue-track"><span className="cue" /></span>
            </div>
          </section>

          {/* JOURNEY */}
          <section className="journey" id="journey" aria-label="My story in five chapters">
            <div className="pin">
              <div className="stage">
                <div className="track">
                  <JourneyArt />
                  {chapterPhotos.map((p, i) => (
                    <Polaroid
                      key={p.src}
                      src={p.src}
                      caption={p.caption}
                      rot={p.rot}
                      className="jphoto pop"
                      sizes="400px"
                      ch={i}
                      style={{ left: `calc(${p.x} * var(--u))`, top: `calc(${p.y} * var(--u))` }}
                    />
                  ))}
                  {chapters.map((c, i) => (
                    <div key={c.kicker} id={`v${i + 1}`} className="vt" style={{ left: `calc(${c.left} * var(--u))` }}>
                      <div className="vhead">
                        <p className="tx vk">0{i + 1} · {c.kicker}</p>
                        <h2 className="tx">{c.title}</h2>
                      </div>
                      <p className="tx vp">{c.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <nav className="chapnav" aria-label="Chapters">
                {chapters.map((c, i) => (
                  <a key={c.kicker} className="num" href={`#v${i + 1}`}>{i + 1}</a>
                ))}
              </nav>
            </div>

            <div className="mcards">
              {chapters.map((c, i) => (
                <article key={c.kicker} className="mcard" style={{ "--i": i } as React.CSSProperties}>
                  <p className="vk">0{i + 1} · {c.kicker}</p>
                  <h2>{c.title}</h2>
                  <CardArt index={i} />
                  <p className="mp">{c.text}</p>
                </article>
              ))}
            </div>
          </section>

          {/* IMPACT */}
          <section className="band" id="impact">
            <div className="wrap center">
              <p className="kick rv">Impact</p>
              <h2 className="h2 rv">Every number here is a young person</h2>
              <div className="band-photos rv" aria-hidden="true">
                <Polaroid src="/photos/book-bus/dsc09616.webp" caption="Book Bus, Dhanusha" rot={-4} sizes="260px" />
                <Polaroid src="/photos/nyca/dsc-3931.webp" caption="9th youth climate conference" rot={2} sizes="260px" />
                <Polaroid src="/photos/plastic-free/img20251129082904.webp" caption="street outreach, Janakpur" rot={-2} sizes="260px" />
                <Polaroid src="/photos/we-for-change/img-20240922-143039.webp" caption="SRHR workshop" rot={3} sizes="260px" />
              </div>
              <ul className="highlights">
                {impact.metrics.map((m, i) => (
                  <li key={m.label} className="rv" style={{ transitionDelay: `${i * 0.1}s` }}>
                    <p className="hnum"><Counter value={m.value} /></p>
                    <h3>{m.label}</h3>
                    <p>{m.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* EXPERIENCE */}
          <section className="sec" id="experience">
            <div className="wrap narrow">
              <SectionHead
                kick="Experience"
                title="Where I've worked and led"
                pins={[
                  { src: "/photos/leo/img-20250630-wa0023.webp", caption: "Leo awards", rot: 5 },
                  { src: "/photos/cop29/img-4435.webp", caption: "COP-29, Baku", rot: -4 },
                ]}
              />
              <div className="rv">
                <ExperienceList />
              </div>
            </div>
          </section>

          {/* PROJECTS */}
          <section className="sec" id="projects">
            <div className="wrap narrow">
              <SectionHead
                kick="Projects"
                title="Campaigns, programmes and conferences"
                pins={[{ src: "/photos/misc/dsc2657.webp", caption: "save Madhesh, save the climate", rot: -3 }]}
              />
              <div className="rv">
                <ProjectList />
              </div>
            </div>
          </section>

          {/* GALLERY */}
          <section className="sec" id="gallery">
            <div className="wrap">
              <SectionHead
                kick="Gallery"
                title="Moments from the field"
                lead="A scrapbook from classrooms, clean-ups, conferences and everything in between. Tap any photo to open it."
              />
              <div className="rv">
                <Gallery />
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section className="sec" id="contact">
            <div className="wrap">
              <SectionHead
                kick="Contact"
                title="Let's work together"
                pins={[{ src: "/photos/leo/9.webp", caption: "say hi!", rot: 4, position: "50% 18%" }]}
              />
              <div className="join-grid">
                <div className="jcard feature rv">
                  <p className="stamp">say namaste</p>
                  <h3 className="jh">Partnerships, speaking, or a youth programme you want to build?</h3>
                  <p>I&apos;d love to hear about it. Write to me, or call during the day, Nepal time.</p>
                  <div className="cta-row">
                    <Button href={`mailto:${contact.emails[0]}`}>Email me</Button>
                    <Button href={contact.phoneHref} variant="ghost">{contact.phone}</Button>
                  </div>
                </div>
                <div className="jcard side rv">
                  <h3 className="jh sm">Write</h3>
                  <p>
                    {contact.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`} className="ul block-link">{e}</a>
                    ))}
                  </p>
                </div>
                <div className="jcard side rv">
                  <h3 className="jh sm">Follow</h3>
                  <div className="social-row">
                    {contact.socials.map((s) => (
                      <a key={s.label} className="btn2 ghost btn-sm" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}<Arrow /></a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ENDING */}
          <section className="ending">
            <div className="wrap center">
              <svg className="end-art" viewBox="0 0 230 240" aria-hidden="true">
                <circle cx="112" cy="104" r="78" fill="#E2D9C7" opacity=".8" className="pulse" />
                <path className="draw-on-view" pathLength={1} d={TREE_LINE} />
              </svg>
              <p className="vision rv">“{hero.closing}”</p>
              <p className="sign rv">— Bikash Sah</p>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="wrap copy-row">
            <p className="copy">© 2026 {site.name} · {contact.location}</p>
            <p className="copy credit">
              Designed &amp; developed by{" "}
              <a href="https://aashishshah.com.np" target="_blank" rel="noopener noreferrer">Aashish Shah</a>
            </p>
            <a href="#top" className="copy ul">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </MotionRoot>
  );
}
