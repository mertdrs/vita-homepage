import { Link, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AmbientSound } from "@/components/vita/AmbientSound";
import { AmbientDetails } from "@/components/vita/AmbientDetails";
import { CustomCursor } from "@/components/vita/CustomCursor";
import { ScrambleText } from "@/components/vita/ScrambleText";
import { siteContent } from "@/content/site";
import { useMediaQuery } from "@/hooks/use-media-query";

const LineScene = lazy(() => import("@/components/vita/LineScene"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteContent.meta.title },
      { name: "description", content: siteContent.meta.description },
      { property: "og:title", content: siteContent.meta.title },
      { property: "og:description", content: siteContent.meta.description },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const mainRef = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [reading, setReading] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    setReading(localStorage.getItem("vita-reading") === "true");
    setSound(localStorage.getItem("vita-sound") === "true");
  }, []);

  useEffect(() => {
    if (reducedMotion || reading) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    lenis.on("scroll", ({ progress: value }: { progress: number }) => { progress.current = value; });
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update); gsap.ticker.lagSmoothing(0);
    const context = gsap.context(() => {
      gsap.to(".hero-line > span", { y: 0, duration: 1.1, stagger: 0.11, ease: "power4.out", delay: 0.2 });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => gsap.from(element, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 84%" } }));
    }, mainRef);
    return () => { context.revert(); lenis.destroy(); gsap.ticker.remove(update); };
  }, [reading, reducedMotion]);

  const toggleReading = () => setReading((value) => { localStorage.setItem("vita-reading", String(!value)); return !value; });
  const toggleSound = () => setSound((value) => { localStorage.setItem("vita-sound", String(!value)); return !value; });

  return (
    <main ref={mainRef} className={reading ? "site-shell reading-mode" : "site-shell"}>
      {!reducedMotion && !reading && <Suspense fallback={null}><LineScene progress={progress} /></Suspense>}
      {(reducedMotion || reading) && <div className="static-line" aria-hidden="true" />}
      {!reading && <AmbientDetails />}
      {!reading && <CustomCursor />}

      <header className="site-header">
        <a href="#start" className="wordmark" data-cursor-label="Start">{siteContent.navigation.brand}</a>
        <div className="header-actions">
          <AmbientSound enabled={sound} onToggle={toggleSound} />
          <Button variant="signal" size="sm" onClick={toggleReading} data-cursor-label="Modus"><BookOpen />{reading ? siteContent.navigation.visualMode : siteContent.navigation.readingMode}</Button>
        </div>
      </header>

      <section id="start" className="hero section-grid" aria-labelledby="hero-title">
        <p className="chapter-number">//00</p>
        <p className="hero-kicker">{siteContent.hero.eyebrow}</p>
        <Link to="/vacation2026" className="vacation-teaser" data-cursor-label="Roadtrip"><span>Neu · 2026</span>Road to Turkey 2026 <b aria-hidden="true">↗</b></Link>
        <h1 id="hero-title" className="hero-title">{siteContent.hero.lines.map((line) => <span className="hero-line" key={line}><span>{line}</span></span>)}</h1>
        <p className="hero-intro" data-reveal>{siteContent.hero.intro}</p>
        <p className="scroll-cue" data-cursor-label="Scrollen"><span />{siteContent.hero.scroll}</p>
      </section>

      <div className="chapters">
        {siteContent.chapters.map((chapter, index) => <section className={`chapter section-grid chapter-${index + 1}`} key={chapter.number} aria-labelledby={`chapter-${index}`}>
          <p className="chapter-number">{chapter.number}</p>
          <p className="section-label"><ScrambleText>{chapter.label}</ScrambleText></p>
          <h2 id={`chapter-${index}`} data-reveal>{chapter.title}</h2>
          <div className="chapter-copy" data-reveal><p>{chapter.body}</p><p className="chapter-meta">{chapter.aside}</p></div>
          {"list" in chapter && <div className="chapter-list" data-reveal>
            <p className="chapter-list-title">{chapter.listTitle}</p>
            <ol aria-label={chapter.listTitle}>{chapter.list.map((item) => <li key={item.marker}>
              <span>{item.marker}</span><div><h3>{item.title}</h3><p>{item.text}</p></div>
            </li>)}</ol>
          </div>}
           {"showcases" in chapter && <div className="showcase-grid" data-reveal>
             {chapter.showcases.map((showcase) => <article className="showcase-column" key={showcase.title}>
               <header><span>{showcase.number}</span><div><h3>{showcase.title}</h3><p>{showcase.intro}</p></div></header>
               <ol>{showcase.items.map((item, itemIndex) => <li key={item.title}>
                 <span>{String(itemIndex + 1).padStart(2, "0")}</span><div><h4>{item.title}</h4><p>{item.text}</p></div>
               </li>)}</ol>
             </article>)}
           </div>}
        </section>)}
      </div>

      <section className="contact section-grid" aria-labelledby="contact-title">
        <p className="chapter-number">{siteContent.contact.number}</p>
        <p className="section-label"><ScrambleText>{siteContent.contact.label}</ScrambleText></p>
        <h2 id="contact-title" data-reveal>{siteContent.contact.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
        <p className="contact-copy" data-reveal>{siteContent.contact.body}</p>
         <a className="contact-link" href={siteContent.contact.email} data-cursor-label="Schreiben">{siteContent.contact.link}<span aria-hidden="true">↗</span></a>
        <p className="legal">{siteContent.contact.legal}</p>
      </section>

      <AnimatePresence>{sound && <motion.div className="sound-status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Volume2 />{siteContent.navigation.soundOn}</motion.div>}</AnimatePresence>
    </main>
  );
}
