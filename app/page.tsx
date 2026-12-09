import Image from "next/image";
import Header from "../components/Header";
import { NAV } from "../lib/nav";
import Motion from "../components/Motion";
import Hero from "../components/Hero";
import Tilt from "../components/Tilt";
import AshtangaTabs from "../components/AshtangaTabs";

const Split = ({ text, as: Tag = "h2", className = "h2" }: { text: string; as?: "h1" | "h2"; className?: string }) => (
  <Tag className={className} data-split>
    {text.split("|").map((line, li) => (
      <span key={li} className="line">
        {line.split(" ").map((w, i) => (
          <span key={i} className="w"><span>{w}&nbsp;</span></span>
        ))}
      </span>
    ))}
  </Tag>
);

const PRACTICE = [
  { t: "Daily Mysore Classes", d: "Individual practice, guided by the teacher at your level.", img: "/img/DSC_9703.webp", cta: "View schedule", pos: "50% 50%" },
  { t: "Retreat Packages", d: "Zen Ashtanga or Zen Surf — yoga, meditation and breathwork in Lombok.", img: "/img/66-scaled.webp", cta: "Explore retreats", pos: "40% 50%" },
  { t: "Ashtanga Intensive", d: "Daily practice with pranayama, philosophy and workshops.", img: "/img/100_0474.webp", cta: "Explore intensives", pos: "50% 35%" },
];

const SOCIAL = [
  ["Instagram", "https://www.instagram.com/ikaraashtangayoga/"],
  ["Facebook", "https://www.facebook.com/ikaraashtangayoga"],
  ["Tripadvisor", "https://www.tripadvisor.com/Attraction_Review-g2155769-d21141337-Reviews-Ikara_Yoga-Kuta_Lombok_West_Nusa_Tenggara.html"],
] as const;

export default function Page() {
  return (
    <>
      <Header />
      <Motion />
      <main>
        <Hero />

        {/* PRACTICE */}
        <section id="practice" className="frame practice light">
          <div className="wrap practice-inner">
            <div className="practice-head">
              <Split text="Deepen your practice|in various ways" />
              <p className="lead" data-reveal>Three paths into traditional Ashtanga — choose yours.</p>
            </div>
            <div className="cards">
              {PRACTICE.map((p) => (
                <div key={p.t} data-card>
                  <Tilt className="card">
                    <div className="card-img">
                      <Image src={p.img} alt={p.t} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectPosition: p.pos }} />
                    </div>
                    <div className="card-body">
                      <h3 className="h3">{p.t}</h3>
                      <p>{p.d}</p>
                      <a href="#contact" className="link">{p.cta} <i>→</i></a>
                    </div>
                  </Tilt>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LOMBOK */}
        <section id="lombok" className="frame lombok dark">
          <div className="wrap lombok-inner">
            <div className="lombok-copy">
              <Split text="Welcome to|Lombok, Indonesia" />
              <p className="lead" data-reveal>
                IKARA is the first and only traditional Ashtanga studio &amp; retreat on the island — pristine nature, far from Bali&apos;s crowds.
              </p>
              <ul className="facts" data-reveal>
                <li><b>1st</b><span>Ashtanga shala in Lombok</span></li>
                <li><b>SYC</b><span>Authorised teacher</span></li>
                <li><b>Daily</b><span>Mysore practice</span></li>
              </ul>
            </div>
            <div className="bento">
              {[
                ["/img/124.webp", "Rice terraces of Lombok", "b1"],
                ["/img/137.webp", "Mount Rinjani at dawn", "b2"],
                ["/img/135.webp", "Sunset over the sea stacks", "b3"],
                ["/img/136.webp", "Hidden waterfall", "b4"],
                ["/img/120.webp", "Buffalo on the beach", "b5"],
              ].map(([src, alt, c]) => (
                <figure key={c} className={`tile ${c}`} data-curtain>
                  <Image src={src} alt={alt} fill sizes="100vw" data-parallax />
                  <figcaption>{alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* TEACHER */}
        <section id="teacher" className="frame teacher sand">
          <div className="wrap teacher-inner">
            <div className="teacher-photo" data-curtain>
              <Image src="/img/48.webp" alt="Marilu, Ashtanga teacher" fill sizes="(max-width: 900px) 100vw, 70vw" style={{ objectPosition: "72% 40%" }} data-parallax />
            </div>
            <div className="teacher-copy">
              <Split text="Meet Marilu" />
              <p className="lead" data-reveal>
                Authorised by the Sharath Yoga Centre in Mysore, India. On the mat since 2002 — Iyengar first, then a lifelong path in Ashtanga.
              </p>
              <ul className="facts facts-dark" data-reveal>
                <li><b>2002</b><span>Began her yoga journey</span></li>
                <li><b>Mysore</b><span>Studied at the source</span></li>
              </ul>
              <div className="teacher-pair">
                <Tilt className="mini"><Image src="/img/2-scaled.webp" alt="Practice at Mysore Palace" fill sizes="22vw" /></Tilt>
                <Tilt className="mini"><Image src="/img/49-1-scaled.webp" alt="With children in India" fill sizes="22vw" style={{ objectPosition: "60% 50%" }} /></Tilt>
              </div>
            </div>
          </div>
        </section>

        {/* ASHTANGA */}
        <section id="ashtanga" className="frame ashtanga light">
          <div className="wrap"><AshtangaTabs /></div>
        </section>

        {/* EVENTS */}
        <section id="events" className="frame events dark">
          <div className="wrap events-inner">
            <Tilt className="poster" max={8}>
              <Image src="/img/post-Womens-Empowerment-Retreat-3.webp" alt="Women's Empowerment Retreat Lombok poster" fill sizes="(max-width: 900px) 80vw, 26vw" />
            </Tilt>
            <div className="events-copy">
              <Split text="Upcoming Events" />
              <p className="lead" data-reveal>Spaces for connection, expression and transformation.</p>
              <ul className="chips" data-reveal>
                <li>Cacao Ceremony</li><li>Sound Healing</li><li>Dance Gatherings</li><li>Women&apos;s Retreat</li>
              </ul>
              <div className="row" data-reveal>
                <a href="https://megatix.co.id/white-label/CacaoCeremonyforest" target="_blank" rel="noopener" className="btn btn-sand">Tickets on Megatix</a>
                <a href="#contact" className="btn btn-ghost">More info</a>
              </div>
            </div>
            <div className="events-photo" data-curtain>
              <Image src="/img/DSC07510-scaled.webp" alt="Hands-on assist in the shala" fill sizes="100vw" data-parallax />
            </div>
          </div>
        </section>

        {/* CONTACT (shares the screen with the footer) */}
        <section id="contact" className="frame contact sand">
          <div className="wrap contact-inner">
            <figure className="contact-photo" data-curtain>
              <Image src="/img/galery_immersion4.webp" alt="Practice in a turquoise doorway in India" fill sizes="(max-width: 900px) 100vw, 600px" style={{ objectPosition: "50% 45%" }} />
            </figure>
            <div className="contact-main">
              <Split text="Begin your practice" />
              <ul className="contact-list" data-reveal>
                <li><div><small>Visit</small><strong>Kuta, Lombok · West Nusa Tenggara</strong></div></li>
                <li><a href="mailto:contact@ikarayoga.com"><small>Email</small><strong>contact@ikarayoga.com</strong><i aria-hidden="true">↗</i></a></li>
                <li><a href="https://wa.me/6282145436733" target="_blank" rel="noopener"><small>WhatsApp</small><strong>+62 821 4543 6733</strong><i aria-hidden="true">↗</i></a></li>
              </ul>
              <form className="news" data-reveal action="mailto:contact@ikarayoga.com" method="post" encType="text/plain">
                <span className="news-k">Newsletter</span>
                <input name="name" placeholder="Your name" aria-label="Name" required />
                <input name="email" type="email" placeholder="Email" aria-label="Email" required />
                <button className="btn btn-ink" type="submit">Subscribe</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap foot-row">
          <a href="#home" className="brand"><Image src="/img/logo.png" alt="Ikara Ashtanga Yoga" width={1200} height={407} sizes="400px" /></a>
          <nav className="foot-nav" aria-label="Footer">
            {NAV.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
          </nav>
          <div className="foot-social">
            {SOCIAL.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noopener">{l}</a>)}
          </div>
        </div>
        <div className="wrap foot-base">
          <span>© 2026 Ikara Yoga · PT Sumaq Lombok LTD</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
