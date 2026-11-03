import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import BMICalculator from "../components/BMICalculator";
import { openEnquiry } from "../components/Enquiry";
import PlanCards from "../components/PlanCards";
import {
  IconApple,
  IconCalendar,
  IconClock,
  IconCoach,
  IconDumbbell,
  IconFist,
  IconFlame,
  IconHeart,
  IconPin,
  IconShield,
  IconUsers,
} from "../components/icons";
import { Arrow, CountUp, Reveal, SplitLines, ease } from "../components/ui";
import { branches } from "../data/branches";
import { img } from "../data/images";
import { services } from "../data/services";
import { gallery, googleRating, reviews } from "../data/site";

const features = [
  { icon: <IconDumbbell />, t: "Premium Equipment", d: "Free weights, platforms, racks, rigs and cardio machines across two well-kept training floors." },
  { icon: <IconCoach />, t: "Certified Coaches", d: "Experienced coaches on the floor from 5 AM, with a plan and technique check for every member." },
  { icon: <IconShield />, t: "Programs for Every Age", d: "From first-timers to Fit at 40 and fighters — every session is scaled to where you are." },
];

const aboutPoints = [
  { icon: <IconCoach />, t: "Personal Training", d: "One-to-one coaching with a written plan." },
  { icon: <IconFlame />, t: "CrossFit & Conditioning", d: "Coached high-intensity classes, every day." },
  { icon: <IconFist />, t: "Muay Thai", d: "Graded classes, pad work and sparring." },
  { icon: <IconApple />, t: "Nutrition Guidance", d: "Simple meal plans built around Indian food." },
];

const why = [
  { icon: <IconDumbbell />, t: "Train With Quality Equipment", d: "Platforms, racks, rigs and cardio machines — maintained daily and laid out so you rarely wait." },
  { icon: <IconCoach />, t: "Guidance at Every Step", d: "Assessment on day one, a program for your goal and coaches who check your form." },
  { icon: <IconHeart />, t: "Programs That Fit Your Life", d: "Fat loss, strength, CrossFit, Muay Thai and Fit at 40 — pick one, or mix them." },
  { icon: <IconClock />, t: "Train on Your Schedule", d: "Open from 5 AM to late evening, Monday to Saturday, with Sunday slots at both branches." },
];

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const band = useRef<HTMLElement>(null);
  const { scrollYProgress: bandP } = useScroll({ target: band, offset: ["start end", "end start"] });
  const bandY = useTransform(bandP, [0, 1], ["-8%", "8%"]);

  const cta = useRef<HTMLElement>(null);
  const { scrollYProgress: ctaP } = useScroll({ target: cta, offset: ["start end", "end start"] });
  const ctaY = useTransform(ctaP, [0, 1], ["-8%", "8%"]);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero" ref={hero}>
        <motion.div className="hero-media" style={{ y: imgY }}>
          <motion.img
            src={img.gymWarehouse}
            alt="Evolution Fitness training floor"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease }}
          />
        </motion.div>
        <div className="wrap">
          <h1 className="hero-title">
            <SplitLines delay={0.2} lines={["Build Your Strength.", "Evolve Your Life."]} />
          </h1>
          <Reveal delay={0.5} y={20}>
            <p className="lede">
              Train at Evolution Fitness — two fully equipped branches in Kumaraswamy Layout and on Kanakapura Road, with
              certified coaches, CrossFit, Muay Thai, fat-loss and strength programs designed to get you real results.
            </p>
          </Reveal>
          <Reveal delay={0.65} y={20}>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => openEnquiry()}>
                Book a Free Trial
              </button>
              <Link to="/services" className="btn">
                Explore Programs
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FEATURE BOXES ---------- */}
      <section>
        <div className="wrap features-wrap">
          <Reveal className="features">
            {features.map((f) => (
              <div className="feature" key={f.t}>
                <span className="icon">{f.icon}</span>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap about-grid">
          <Reveal>
            <span className="eyebrow">About Us</span>
            <h2 className="h-lg" style={{ margin: "10px 0 18px" }}>
              Welcome to Evolution Fitness
            </h2>
            <p className="lede" style={{ marginBottom: 28 }}>
              Evolution Fitness is a coached gym in south Bengaluru built for people who want results, not just a
              membership card. Both branches run the same system: an assessment on day one, a program matched to your goal,
              and coaches on the floor through every session — whether you're lifting, losing weight, learning Muay Thai or
              getting back into shape after 40.
            </p>
            <div className="mini-features">
              {aboutPoints.map((a) => (
                <div key={a.t} style={{ display: "flex", gap: 14 }}>
                  <span className="icon">{a.icon}</span>
                  <div>
                    <h4>{a.t}</h4>
                    <p>{a.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn btn-primary" style={{ marginTop: 16 }}>
              Read More
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="about-img">
              <img src={img.benchSpot} alt="Coach spotting a member on the bench press" loading="lazy" />
              <div className="badge">
                <strong>5 AM</strong>
                <span>Doors open, Mon–Sat</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section className="stats-band" ref={band}>
        <motion.img src={img.gymMachines} alt="" style={{ y: bandY, scale: 1.2 }} />
        <div className="wrap">
          <div className="stats">
            {[
              { v: `${googleRating.score}★`, l: "Google Rating" },
              { v: "02", l: "Branches" },
              { v: `0${services.length}`, l: "Coached Programs" },
              { v: `${branches.reduce((n, b) => n + b.trainers.length, 0)}+`, l: "Professional Trainers" },
            ].map((s) => (
              <div className="stat" key={s.l}>
                <strong>
                  <CountUp value={s.v} />
                </strong>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROGRAMS ---------- */}
      <section className="section" id="programs">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Our Fitness Programs</span>
              <h2 className="h-lg" style={{ marginTop: 10 }}>
                Transform Your Body With Expert Coaching & Proven Programs
              </h2>
            </div>
            <div>
              <p className="lede">
                Whether your goal is fat loss, muscle, strength, fighting fitness or staying strong after 40, every program
                comes with a coach, a plan and a way to measure progress. Open any program for the full details, timetable
                and every exercise we teach.
              </p>
              <span className="underline" />
            </div>
          </div>
          <div className="bento">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06} y={30}>
                <Link to={`/services/${s.slug}`} className="program-card">
                  <img src={s.image} alt="" loading="lazy" />
                  <h3>{s.name}</h3>
                  <p>{s.summary}</p>
                  <span className="more">
                    Learn More <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BRANCHES ---------- */}
      <section className="section alt" id="branches">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Our Branches</span>
            <h2 className="h-lg">Two Branches. One Standard.</h2>
            <p className="lede">Same coaching, same programs, same quality — pick the branch closest to you.</p>
          </div>
          <div className="branch-cards">
            {branches.map((b, i) => (
              <Reveal key={b.slug} delay={i * 0.1}>
                <article className="branch-card">
                  <Link to={`/branches/${b.slug}`} className="img">
                    <img src={b.image} alt={`${b.name} branch`} loading="lazy" />
                  </Link>
                  <div className="body">
                    <span className="eyebrow" style={{ color: "var(--accent)" }}>
                      {b.navLabel}
                    </span>
                    <h3>{b.name}</h3>
                    <ul className="info-list">
                      <li>
                        <IconPin />
                        {b.address}
                      </li>
                      <li>
                        <IconClock />
                        Mon–Sat {b.hours.weekdays} · Sun {b.hours.sunday}
                      </li>
                      <li>
                        <IconUsers />
                        {b.services.map((s) => services.find((x) => x.slug === s)?.short).join(" · ")}
                      </li>
                    </ul>
                    <div className="actions">
                      <Link to={`/branches/${b.slug}`} className="btn btn-primary">
                        View Branch
                      </Link>
                      <a
                        className="btn"
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.mapQuery)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Get Directions
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- MEMBERSHIP BANNER + PRICING ---------- */}
      <section className="banner center">
        <div className="bg">
          <img src={img.gymFloor} alt="" loading="lazy" />
        </div>
        <div className="wrap inner">
          <span className="eyebrow">Join Our Fitness Community</span>
          <h2 className="h-xl">Membership Packages</h2>
          <p className="lede" style={{ color: "#dfe6f1" }}>
            Every membership includes full gym access at your home branch, a fitness assessment and coaches on the floor.
            Longer plans add group programs, nutrition and personal training.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Pricing Plan</span>
            <h2 className="h-lg">Choose the Plan That Suits Your Fitness Journey</h2>
          </div>
          <PlanCards />
        </div>
      </section>

      {/* ---------- BMI ---------- */}
      <section className="section alt">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Know Your Numbers</span>
              <h2 className="h-lg" style={{ marginTop: 10 }}>
                Check Your BMI
              </h2>
            </div>
            <div>
              <p className="lede">
                A quick check against both WHO and Asian-Indian cut-offs. The full calculator, with calorie targets and
                references, is on our Fat Loss page.
              </p>
              <Link to="/services/fat-loss#bmi" className="btn" style={{ marginTop: 18 }}>
                Full Calculator <Arrow />
              </Link>
            </div>
          </div>
          <Reveal>
            <BMICalculator compact />
          </Reveal>
        </div>
      </section>

      {/* ---------- GALLERY HIGHLIGHTS ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Gallery</span>
            <h2 className="h-lg">Inside Evolution Fitness</h2>
          </div>
          <div className="photo-grid">
            {gallery.slice(0, 6).map((g, i) => (
              <Reveal key={g.src} delay={i * 0.05} y={24}>
                <Link to="/gallery" aria-label={g.caption} style={{ display: "block" }} className="photo-grid-item">
                  <img src={g.src.replace("w=1600", "w=900")} alt={g.caption} loading="lazy" />
                </Link>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link to="/gallery" className="btn">
              View Full Gallery <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- REVIEWS ---------- */}
      <section className="section alt">
        <div className="wrap reviews">
          <Reveal className="photo">
            <img src={img.gymRacks} alt="Evolution Fitness strength area" loading="lazy" />
          </Reveal>
          <div style={{ display: "grid", gap: 24 }}>
            <div>
              <span className="eyebrow">Testimonials</span>
              <h2 className="h-lg" style={{ marginTop: 10 }}>
                What Our Members Say
              </h2>
            </div>
            <div className="rating">
              <strong>{googleRating.score}</strong>
              <div>
                <div className="stars">★★★★★</div>
                <span className="muted">Based on {googleRating.count} Google reviews</span>
              </div>
            </div>
            {reviews.slice(0, 2).map((r) => (
              <div className="quote" key={r.name}>
                <p>“{r.text}”</p>
                <div className="who">
                  <strong>{r.name}</strong>
                  <span>{r.role}</span>
                </div>
              </div>
            ))}
            <a className="btn btn-primary" href={googleRating.url} target="_blank" rel="noreferrer" style={{ justifySelf: "start" }}>
              Read Reviews on Google
            </a>
          </div>
        </div>
      </section>

      {/* ---------- CTA BANNER ---------- */}
      <section className="banner left" ref={cta}>
        <motion.div className="bg" style={{ y: ctaY }}>
          <img src={img.gymRedLights} alt="" loading="lazy" />
        </motion.div>
        <div className="wrap">
          <div className="inner">
            <h2 className="h-xl">Become the Strongest Version of Yourself</h2>
            <p className="lede" style={{ color: "#dfe6f1" }}>
              Expert coaching, quality equipment and a community that pushes you forward. Whatever your goal — fat loss,
              muscle, strength or fighting fitness — we'll help you get there.
            </p>
            <div>
              <button className="btn btn-primary" onClick={() => openEnquiry()}>
                Start Your Journey
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- WHY CHOOSE US ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="h-lg">Everything You Need to Reach Your Fitness Goals</h2>
            <p className="lede">Expert coaching, quality equipment, structured programs and a motivating place to train.</p>
          </div>
          <div className="why">
            {why.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.06} className="why-card">
                <span className="icon">{w.icon}</span>
                <div>
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
            <Link to="/membership" className="btn">
              <IconCalendar className="arrow" /> View Membership & Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
