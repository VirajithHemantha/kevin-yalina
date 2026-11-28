"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { calendarUrl, invitation as inv } from "@/lib/config";
import Countdown from "./Countdown";
import Gallery from "./Gallery";
import RsvpForm from "./RsvpForm";
import Wishes from "./Wishes";
import BottomNav from "./BottomNav";
import { MusicIcon } from "./Icons";
import { Butterfly, Framed, Orn, RibbonDivider, SectionTitle, Sparkles } from "./Ornaments";
import HeroCollage from "./HeroCollage";
import WeddingTimeline from "./WeddingTimeline";
import WeddingCalendar from "./WeddingCalendar";

type Stage = "closed" | "opening" | "open";

export default function Invitation({ guest }: { guest?: string }) {
  const [stage, setStage] = useState<Stage>("closed");
  const [playing, setPlaying] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2200);
  }, []);

  const setMusic = useCallback((play: boolean) => {
    const a = audioRef.current;
    if (!a) return;
    if (play) a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else {
      a.pause();
      setPlaying(false);
    }
  }, []);

  const open = () => {
    if (stage !== "closed") return;
    setStage("opening");
    setMusic(true);
    window.scrollTo(0, 0);
    // seal breaks → curtains part → cover removed
    setTimeout(() => {
      document.body.classList.remove("locked");
      setStage("open");
    }, 1900);
  };

  // Scroll-reveal animations
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const couple = inv.coupleNames;

  return (
    <>
      {/* ============ COVER: velvet stage + sealed envelope ============ */}
      {stage !== "open" && (
        <section className={`cover ${stage}`} aria-label="Invitation cover">
          <Sparkles count={18} />
          <div className="cover-inner">
            <div className="cover-monogram script" aria-hidden="true">
              {inv.initials}
            </div>

            <h1 className="invited">
              <span className="script">You&rsquo;re</span>
              <span className="invited-word">Invited</span>
            </h1>

            <div className="envelope-wrap">
              <Orn name="floralLily" className="env-flower env-flower-l" priority sizes="140px" />
              <Orn name="envelopeClosed" className="envelope" priority sizes="300px" />
              <Orn name="floralBlue" className="env-flower env-flower-r" priority sizes="140px" />
              <Orn name="key" className="env-key" sizes="110px" />
              <div className="env-butterfly" aria-hidden="true">
                <Orn name="butterflyIvory" priority sizes="80px" />
              </div>
              <button className="seal-btn" onClick={open} aria-label="Open invitation">
                <span className="seal-mono script">
                  {inv.initials}
                </span>
              </button>
            </div>

            <p className="dear">Dear,</p>
            <p className="guest">{guest ?? "Honoured Guest"}</p>
            <p className="apology">We apologise if there is any misspelling of your name or title</p>
            <button className="btn open-btn" onClick={open}>
              Open Invitation
            </button>
          </div>
        </section>
      )}

      {/* ============ MAIN ============ */}
      <main className={stage === "open" ? "shown" : ""}>
        {/* Hero */}
        <section className="hero" id="home">
          <Sparkles count={16} />
          <HeroCollage />
        </section>

        {/* Countdown */}
        <section className="section countdown-sec">
          {guest && (
            <p className="lead invite-line reveal">
              We cordially invite <span className="invite-name">{guest}</span> to celebrate our special day with us.
            </p>
          )}
          <p className="eyebrow reveal">Counting down to forever</p>
          <p className="date reveal">{inv.dateLabel}</p>
          <Countdown target={inv.weddingDate} />
          <a className="btn reveal" href={calendarUrl} target="_blank" rel="noopener noreferrer">
            Save the Date
          </a>
          <WeddingCalendar date={inv.weddingDate} />
        </section>

        {/* Note card */}
        <section className="section quote">
          <div className="note-card reveal">
            <Orn name="floralBlue" className="note-flower" sizes="120px" />
            <Orn name="branch" className="note-branch" sizes="120px" />
            <p className="note-heading script">{inv.quote.heading}</p>
            <p className="note-text">&ldquo;{inv.quote.text}&rdquo;</p>
            <p className="note-by">({inv.quote.by})</p>
          </div>
        </section>

        <RibbonDivider />

        {/* Couple */}
        <section className="section" id="couple">
          <SectionTitle eyebrow="Bride & Groom" title="The Couple" />
          <p className="lead reveal">{inv.blessing}</p>
          <div className="people">
            {[inv.bride, inv.groom].map((p, i) => (
              <div key={p.full} className="person-slot">
                {i === 1 && (
                  <div className="amp-seal reveal" aria-hidden="true">
                    <Orn name="seal" sizes="90px" />
                  </div>
                )}
                <article className={`person reveal ${i === 0 ? "is-bride" : "is-groom"}`}>
                  <div className="portrait">
                    <Framed name="frameArch" className="person-frame" sizes="(max-width: 600px) 70vw, 260px" pad={-1.4}>
                      <div className="portrait-photo">
                        <Image
                          src={p.photo}
                          alt={p.full}
                          fill
                          sizes="(max-width: 600px) 60vw, 220px"
                          style={{ objectPosition: p.photoPosition }}
                          unoptimized={p.photo.startsWith("http")}
                        />
                      </div>
                    </Framed>
                    <Orn name={i === 0 ? "floralBlue" : "floralLily"} className="portrait-flower" sizes="130px" />
                    <div className="portrait-fly" aria-hidden="true">
                      <Orn name={i === 0 ? "butterflyBlue" : "butterflyIvory"} sizes="50px" />
                    </div>
                  </div>
                  <p className="person-role">{i === 0 ? "The Bride" : "The Groom"}</p>
                  <h4 className="script">{p.full}</h4>
                  <span className="person-rule" aria-hidden="true" />
                  <p className="person-parents">
                    {p.relation}
                    <br />
                    <span>{p.parents}</span>
                  </p>
                  {p.instagram && (
                    <a className="ig" href={`https://instagram.com/${p.instagram}`} target="_blank" rel="noopener noreferrer">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" />
                      </svg>
                      {p.instagram}
                    </a>
                  )}
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* Events */}
        <div className="events-wrap">
          <Sparkles count={20} />
          <Orn name="floralLily" className="corner tr" sizes="200px" />
          <section className="section" id="event">
            <SectionTitle eyebrow="Save the Date" title="Wedding Events" />
            <div className="event-grid">
              {inv.events.map((e) => (
                <Framed key={e.name} name="frameVelvet" className="event-frame reveal" sizes="340px" pad={5}>
                  <h4 className="script">{e.name}</h4>
                  <p className="day">{e.day}</p>
                  <p className="time">{e.time}</p>
                  <p className="place">
                    <b>{e.venue}</b>
                    <br />
                    {e.address}
                  </p>
                  <a className="btn btn-small btn-silver" href={e.map} target="_blank" rel="noopener noreferrer">
                    View Map
                  </a>
                </Framed>
              ))}
            </div>
          </section>
        </div>

        <WeddingTimeline />

        {/* Story */}
        {inv.story.length > 0 && (
          <section className="section story-sec" id="story">
            <Orn name="branch" className="story-branch" sizes="220px" />
            <Butterfly ivory className="b-story" />
            <SectionTitle eyebrow="Our Journey" title="Love Story" />
            <ol className="timeline">
              {inv.story.map((s) => (
                <li className="reveal" key={s.year + s.title}>
                  <span className="yr">{s.year}</span>
                  <h5>{s.title}</h5>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <RibbonDivider />

        {/* Gallery */}
        <section className="section" id="gallery">
          <SectionTitle eyebrow="Moments" title="Our Gallery" />
          <Gallery images={inv.gallery} />
        </section>

        {/* RSVP */}
        <section className="section rsvp-sec" id="rsvp">
          <Orn name="floralBlue" className="corner bl" sizes="220px" />
          <SectionTitle eyebrow="Kindly Reply" title="RSVP" />
          <RsvpForm defaultName={guest} couple={couple} whatsapp={inv.whatsapp} />
          <p className="rsvp-contacts reveal">
            {inv.rsvpContacts.map((r, i) => (
              <span key={r.phone}>
                {i > 0 && <span className="sep"> | </span>}
                {r.name} : <a href={`tel:${r.phone.replace(/\D/g, "")}`}>{r.phone}</a>
              </span>
            ))}
          </p>
        </section>

        {/* Wishes */}
        <section className="section" id="wishes">
          <SectionTitle eyebrow="Guest Book" title="Wishes" />
          <Wishes notify={notify} />
        </section>

        {/* Closing */}
        <section className="section closing">
          <Sparkles count={14} />
          <Butterfly className="b-close" />
          <div className="closing-arch reveal">
            <Orn name="archLine" sizes="(max-width: 600px) 80vw, 340px" />
            <div className="closing-text">
              <p className="small">With love,</p>
              <h3 className="script couple">{couple}</h3>
            </div>
          </div>
          <p className="lead reveal">It would be a joy and an honour if you could attend and give your blessing.</p>
          <div className="closing-seal reveal" aria-hidden="true">
            <Orn name="seal" sizes="80px" />
          </div>
        </section>

        <footer className="footer">
          <p>Made with love · {new Date(inv.weddingDate).getFullYear()}</p>
          <p className="footer-credit">
            Want a beautiful wedding website like this? Create yours with{" "}
            <a target="_blank" rel="noreferrer" href="https://wa.me/94707819074">
              invitemint
            </a>
          </p>
        </footer>
      </main>

      <BottomNav />

      <button
        className={`music-btn${playing ? " playing" : ""}`}
        onClick={() => setMusic(!playing)}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        <MusicIcon />
      </button>
      <audio ref={audioRef} src={inv.music} loop preload="none" />

      <div className={`toast${toastMsg ? " show" : ""}`} role="status">
        {toastMsg}
      </div>
    </>
  );
}
