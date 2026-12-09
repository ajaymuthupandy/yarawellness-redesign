"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  NAV, PILLARS, THERAPIES, PACKAGES, CURRENCIES, type Currency, price, GALLERY, REVIEWS, FAQS, WA, waText,
} from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const headerH = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 76;

/* ---------- visibility hook: pause work that is off screen ---------- */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting));
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

/* ---------- 3D tilt wrapper ---------- */
function Tilt({ children, className = "", max = 8, style }: { children: ReactNode; className?: string; max?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <div ref={ref} className={`tilt ${className}`} style={style} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}

/* ---------- Header ---------- */
function Header({ onNav }: { onNav: (id: string) => void }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => onNav(id));
  };
  return (
    <header className={`hdr ${solid || open ? "is-solid" : ""} ${open ? "is-open" : ""}`}>
      <div className="hdr-in wrap">
        <a href="#home" onClick={go("home")} className="logo" aria-label="Yara Wellness home">
          <img src="/img/logo-white.svg" alt="Yara Wellness" className="logo-w" width={164} height={40} />
          <img src="/img/logo.svg" alt="" aria-hidden className="logo-d" width={164} height={40} />
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a>
          ))}
        </nav>
        <a className="btn btn-gold hdr-cta" href={waText("Hello Yara, I would like to book a retreat.")} target="_blank" rel="noreferrer">
          Book Now
        </a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </div>
      <nav className="mnav" aria-label="Mobile" hidden={!open}>
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a>
        ))}
        <a className="btn btn-gold" href={WA} target="_blank" rel="noreferrer">Book Now</a>
      </nav>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero({ onNav }: { onNav: (id: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const ctx = gsap.context(() => {
      gsap.from(".hw", { yPercent: 110, rotateX: -70, opacity: 0, duration: 1.1, stagger: 0.07, ease: "expo.out", delay: 0.15 });
      gsap.from(".hero-sub, .hero-ctas", { y: 24, opacity: 0, duration: 0.9, stagger: 0.12, delay: 0.6, ease: "power3.out" });
      gsap.from(".award", { opacity: 0, scale: 0.85, rotateY: -40, duration: 1.2, delay: 0.8, ease: "expo.out" });
      gsap.to(".hero-video", { yPercent: 12, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
    }, el);
    // quickTo reuses one tween per property instead of creating a tween on every mousemove
    const q = (sel: string, prop: string) => gsap.quickTo(el.querySelector(sel), prop, { duration: 1.2, ease: "power3.out" });
    const cx = q(".hero-copy", "x"), cy = q(".hero-copy", "y"), crx = q(".hero-copy", "rotateX"), cry = q(".hero-copy", "rotateY");
    const ax = q(".award", "x"), ay = q(".award", "y"), arx = q(".award", "rotateX"), ary = q(".award", "rotateY");
    const move = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      cx(x * -14); cy(y * -10); cry(x * 5); crx(-y * 4);
      ax(x * 18); ay(y * 14); ary(x * 18); arx(-y * 12);
    };
    el.addEventListener("mousemove", move);
    const video = el.querySelector("video")!;
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) video.play().catch(() => {}); else video.pause(); });
    io.observe(el);
    return () => { ctx.revert(); io.disconnect(); el.removeEventListener("mousemove", move); };
  }, []);
  const words = ["Doctor-Led", "Ayurveda", "in", "Bali"];
  return (
    <section id="home" className="hero" ref={ref}>
      <video className="hero-video" autoPlay muted loop playsInline preload="auto" poster="/img/poster.webp" aria-hidden>
        <source src="/video/hero-1600.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <h1>
            {words.map((w, i) => (
              <span className="hw-mask" key={i}><span className="hw">{w}</span></span>
            ))}
          </h1>
          <p className="hero-sub">Authentic Ayurveda, mindful yoga and personalised care in the calm of Tabanan.</p>
          <div className="hero-ctas">
            <a href="#packages" className="btn btn-gold" onClick={(e) => { e.preventDefault(); onNav("packages"); }}>View Our Retreats</a>
            <a href={waText("Hello Yara, I would like to book a consultation.")} target="_blank" rel="noreferrer" className="btn btn-ghost">Book a Consultation</a>
          </div>
        </div>
        <div className="award" aria-label="Destination Deluxe Awards 2026 finalist">
          <Image src="/img/award.webp" alt="" width={137} height={274} className="award-leaf" />
          <div>
            <strong>Wellness Program of the Year</strong>
            <span>Finalist, Destination Deluxe Awards &amp; Wellness Summit 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Offerings ---------- */
function Offerings() {
  return (
    <section id="offerings" className="frame sec-cream">
      <div className="wrap off">
        <div className="off-head rv">
          <h2>Restore your natural harmony</h2>
          <p>True wellness begins with balance: authentic Ayurveda, mindful yoga and doctor-led care.</p>
        </div>
        <div className="off-grid">
          {PILLARS.map((p) => (
            <Tilt key={p.title} className="pill rv" max={10}>
              <div className="pill-art"><Image src={p.img} alt={p.title} fill loading="eager" sizes="(max-width: 900px) 90vw, 30vw" /></div>
              <div className="pill-txt">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
              <span className="pill-glare" />
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Therapies ---------- */
function Therapies() {
  const [active, setActive] = useState(0);
  const inView = useInView<HTMLElement>();
  const next = () => setActive((a) => (a + 1) % THERAPIES.length);
  return (
    <section id="therapies" className="frame sec-ink" ref={inView.ref}>
      <div className={`wrap ther ${inView.visible ? "" : "idle"}`}>
        <div className="ther-list">
          <h2 className="rv">Healing Therapies</h2>
          <ul>
            {THERAPIES.map((t, i) => (
              <li key={t.name} className={`rv ${i === active ? "on" : ""}`}>
                <button onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-pressed={i === active}>
                  <span className="t-dot" aria-hidden />
                  <span className="t-body">
                    <span className="t-name">{t.name}</span>
                    <span className="t-txt"><span>{t.text}</span></span>
                  </span>
                  {i === active && <span className="t-bar" aria-hidden onAnimationEnd={next} />}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="ther-stage">
          {THERAPIES.map((t, i) => {
            const d = (i - active + THERAPIES.length) % THERAPIES.length;
            const pos = d === 0 ? "t-cur" : d === 1 ? "t-nxt" : d === THERAPIES.length - 1 ? "t-prv" : "t-off";
            return (
              <figure key={t.name} className={`ther-card ${pos}`}>
                <Image src={t.img} alt={t.name} fill loading="eager" sizes="(max-width: 900px) 80vw, 34vw" />
                <figcaption>{t.name}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Vaidya ---------- */
function Vaidya() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".vd-img img", { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  const creds = [
    "Former Physician at Apollo AyurVAID",
    "Trained in Classical Panchakarma",
    "Gut, Mental & Joint Health",
  ];
  return (
    <section id="vaidya" className="frame sec-sand" ref={ref}>
      <div className="wrap vd">
        <Tilt className="vd-img rv" max={6}>
          <Image src="/img/dr-raj.webp" alt="Vaidya Kiran B Raj" fill quality={90} sizes="(max-width: 1023px) 130vw, 62vw" />
          <span className="vd-ring" aria-hidden />
        </Tilt>
        <div className="vd-copy">
          <h2 className="rv">Meet Dr. Kiran B Raj</h2>
          <p className="vd-role rv">Our Resident Ayurvedic Vaidya</p>
          <p className="rv">Classical rigour meets a refined understanding of modern, complex conditions, shaped at India&apos;s leading Ayurvedic hospital.</p>
          <ul className="creds">
            {creds.map((c) => (
              <li key={c} className="rv">
                <svg viewBox="0 0 24 24" aria-hidden><path d="M12 2c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 3-7 6-11Z" /></svg>
                {c}
              </li>
            ))}
          </ul>
          <a className="btn btn-dark rv" href={waText("Hello Yara, I would like to book a consultation with Dr. Kiran.")} target="_blank" rel="noreferrer">
            Book your Consultation
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Packages ---------- */
function Packages() {
  const [cur, setCur] = useState<Currency>("IDR");
  return (
    <section id="packages" className="frame sec-cream">
      <div className="wrap pk">
        <div className="pk-head rv">
          <h2>Choose Your Retreat</h2>
          <div className="cur" role="group" aria-label="Currency">
            {CURRENCIES.map((c) => (
              <button key={c} className={c === cur ? "on" : ""} onClick={() => setCur(c)} aria-pressed={c === cur}>{c}</button>
            ))}
          </div>
        </div>
        <div className="pk-grid">
          {PACKAGES.map((p) => (
            <Tilt key={p.name} className={`pk-card rv ${p.popular ? "pop" : ""}`} max={7}>
              <div className="pk-img">
                <Image src={p.img} alt="" fill sizes="(max-width: 900px) 90vw, 30vw" />
                {p.popular && <span className="pk-badge">Most Popular</span>}
                <span className="pk-nights">{p.nights}</span>
              </div>
              <div className="pk-body">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <div className="pk-foot">
                  <span className="pk-price" key={cur}>{price(p.idr, cur)}</span>
                  <a className="btn btn-gold btn-sm" href={waText(`Hello Yara, I would like to book the ${p.name} (${p.nights}).`)} target="_blank" rel="noreferrer">Book Now</a>
                </div>
              </div>
              <span className="pill-glare" />
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Gallery: 3D ring ---------- */
function Gallery() {
  const sec = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let scrollRot = 0, drag = 0, vel = 0, auto = 0, raf = 0, down = false, lastX = 0;
    const st = ScrollTrigger.create({
      trigger: sec.current, start: "top bottom", end: "bottom top",
      onUpdate: (s) => { scrollRot = s.progress * 140; },
    });
    const tick = () => {
      if (!down) { drag += vel; vel *= 0.94; auto += 0.04; }
      if (ring.current) ring.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateX(-6deg) rotateY(${-(scrollRot + drag + auto)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    // only animate the ring while the gallery is on screen
    const io = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      if (en.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(sec.current!);
    const el = sec.current!.querySelector(".ring-stage") as HTMLElement;
    const pd = (e: PointerEvent) => { down = true; lastX = e.clientX; el.setPointerCapture(e.pointerId); };
    const pm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - lastX; lastX = e.clientX; drag -= dx * 0.25; vel = -dx * 0.25; };
    const pu = () => { down = false; };
    el.addEventListener("pointerdown", pd); el.addEventListener("pointermove", pm); el.addEventListener("pointerup", pu); el.addEventListener("pointercancel", pu);
    return () => { st.kill(); io.disconnect(); cancelAnimationFrame(raf); el.removeEventListener("pointerdown", pd); el.removeEventListener("pointermove", pm); el.removeEventListener("pointerup", pu); el.removeEventListener("pointercancel", pu); };
  }, []);
  const n = GALLERY.length;
  return (
    <section id="gallery" className="frame sec-ink gal" ref={sec}>
      <div className="wrap gal-head rv">
        <h2>Glimpses of Yara</h2>
        <p>Drag to wander through the jungle, the rooms and the table.</p>
      </div>
      <div className="ring-stage">
        <div className="ring" ref={ring} style={{ "--n": n } as CSSProperties}>
          {GALLERY.map((src, i) => (
            <figure key={src} className="ring-item" style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(var(--r))` }}>
              <Image src={src} alt="" fill sizes="400px" draggable={false} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Reviews: 3D deck ---------- */
function Reviews() {
  const [i, setI] = useState(0);
  const n = REVIEWS.length;
  const paused = useRef(false);
  const inView = useInView<HTMLElement>();
  const visible = useRef(false);
  visible.current = inView.visible;
  useEffect(() => {
    const t = setInterval(() => { if (!paused.current && visible.current) setI((v) => (v + 1) % n); }, 5000);
    return () => clearInterval(t);
  }, [n]);
  return (
    <section id="reviews" className="frame sec-cream" ref={inView.ref}>
      <div className="wrap rvw">
        <Tilt className="rvw-img rv" max={6}>
          <Image src="/img/g13.webp" alt="Morning light in the Yara jungle" fill sizes="(max-width: 900px) 90vw, 38vw" />
          <div className="rvw-score">
            <strong>“I felt seen. I felt held.”</strong>
            <span>YARA Experiences</span>
          </div>
        </Tilt>
        <div className="rvw-side" onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}>
          <h2 className="rv">Guest Reflections</h2>
          <div className="deck rv">
            {REVIEWS.map((r, k) => {
              const d = (k - i + n) % n;
              return (
                <blockquote key={r.name} className="deck-card" data-d={Math.min(d, 3)} aria-hidden={d !== 0}>
                  <span className="q" aria-hidden>“</span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  <cite>{r.name}</cite>
                </blockquote>
              );
            })}
          </div>
          <div className="deck-ctl rv">
            <button aria-label="Previous review" onClick={() => setI((v) => (v - 1 + n) % n)}>←</button>
            <div className="dots">
              {REVIEWS.map((r, k) => (
                <button key={r.name} aria-label={`Review ${k + 1}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />
              ))}
            </div>
            <button aria-label="Next review" onClick={() => setI((v) => (v + 1) % n)}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ (last section) ---------- */
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="frame last sec-sand">
      <div className="wrap faq">
        <div className="faq-list">
          <h2 className="rv">Questions &amp; Clarity</h2>
          {FAQS.map((f, k) => (
            <div key={f.q} className={`fq rv ${open === k ? "on" : ""}`}>
              <button onClick={() => setOpen(open === k ? -1 : k)} aria-expanded={open === k}>
                {f.q}<span aria-hidden>+</span>
              </button>
              <div className="fa"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
        <Tilt className="faq-card rv" max={6}>
          <Image src="/img/g12.webp" alt="" fill sizes="(max-width: 900px) 90vw, 34vw" />
          <div className="faq-card-in">
            <h3>Still deciding?</h3>
            <p>Our Ayurvedic concierge is available daily.</p>
            <a className="btn btn-gold" href={waText("Hello Yara, I have a question about your retreats.")} target="_blank" rel="noreferrer">Talk to our team</a>
          </div>
        </Tilt>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer({ onNav }: { onNav: (id: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <footer className="ftr" ref={ref}>
      <div className="wrap">
        <div className="ftr-top">
          <a href="#home" className="ftr-logo" aria-label="Yara Wellness home" onClick={(e) => { e.preventDefault(); onNav("home"); }}>
            <img src="/img/logo-white.svg" alt="Yara Wellness" width={150} height={37} />
          </a>
          <nav className="ftr-nav" aria-label="Footer">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); onNav(n.id); }}>{n.label}</a>
            ))}
          </nav>
          <div className="soc">
            <a href="https://www.instagram.com/yarawellness/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com/profile.php?id=61583944079871" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.tiktok.com/@yara.wellness" target="_blank" rel="noreferrer">TikTok</a>
          </div>
        </div>
        <div className="ftr-bot">
          <div className="ftr-contact">
            <span>Jl. Buwit, Kediri, Tabanan, Bali 82121</span>
            <a href="tel:+6285190227692">+62 851-9022-7692</a>
            <a href="mailto:info@yarawellness.com">info@yarawellness.com</a>
          </div>
          <p className="copy">© {new Date().getFullYear()} Yara Wellness. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */
export default function Site() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Native scrolling runs on the compositor thread, so it never lags behind the wheel.
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.utils.toArray<HTMLElement>("main section:not(.hero)").forEach((s) => {
        const items = s.querySelectorAll(".rv");
        if (!items.length) return;
        gsap.from(items, {
          y: 22, opacity: 0, duration: 0.7, stagger: 0.05, ease: "power2.out", clearProps: "transform,opacity",
          onStart() { items.forEach((i) => i.classList.add("no-tr")); },
          onComplete() { items.forEach((i) => i.classList.remove("no-tr")); },
          scrollTrigger: { trigger: s, start: "top 78%", once: true },
        });
      });
    });
    // After the page has loaded, quietly fetch and decode the below-the-fold images
    // so scrolling never stalls on a first-time image decode.
    const warm = () => {
      const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]'));
      imgs.forEach((img, i) => setTimeout(() => { img.loading = "eager"; img.decode?.().catch(() => {}); }, 80 * i));
    };
    const onLoad = () => {
      ScrollTrigger.refresh();
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
      if (ric) ric(warm); else setTimeout(warm, 400);
    };
    if (document.readyState === "complete") setTimeout(onLoad, 0);
    window.addEventListener("load", onLoad);
    return () => { ctx.revert(); window.removeEventListener("load", onLoad); };
  }, []);

  const onNav = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = id === "home" ? 0 : Math.round(el.getBoundingClientRect().top + window.scrollY - headerH());
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <Header onNav={onNav} />
      <main>
        <Hero onNav={onNav} />
        <Offerings />
        <Therapies />
        <Vaidya />
        <Packages />
        <Gallery />
        <Reviews />
        <Faq />
      </main>
      <Footer onNav={onNav} />
    </>
  );
}
