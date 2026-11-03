import { Link } from "react-router-dom";
import { branches } from "../data/branches";
import { real } from "../data/images";
import { socials } from "../data/site";
import { ContactForm } from "./Enquiry";
import { IconFacebook, IconInstagram, IconPhone, IconPin, IconWhatsApp, IconYouTube } from "./icons";
import FloatContact from "./FloatContact";
import { Logo, Reveal } from "./ui";

const phone = branches[0].phone;
const tel = `tel:${phone.replace(/\s/g, "")}`;
const wa = `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Evolution Fitness, I'd like to know more.")}`;

const quick = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Training" },
  { to: "/membership", label: "Membership & Services" },
  { to: "/offers", label: "Offers" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blog", label: "Blog" },
];

export default function Footer() {
  return (
    <>
      {/* Get in touch (on every page, above the footer) */}
      <section className="section" id="contact">
        <div className="wrap contact">
          <Reveal className="photo">
            <img src={real.kslMainFloor} alt="Functional training area at Evolution Fitness" loading="lazy" />
          </Reveal>
          <div style={{ display: "grid", gap: 22, alignContent: "center" }}>
            <div>
              <span className="eyebrow">Contact Us</span>
              <h2 className="h-lg" style={{ marginTop: 8 }}>
                Get in Touch With Us
              </h2>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Logo />
            <p className="muted" style={{ marginTop: 18, fontSize: 15, maxWidth: "34ch" }}>
              Coached strength, CrossFit, Muay Thai and fitness programs for every age, at two branches in south Bengaluru.
            </p>
            <div className="socials">
              {socials.facebook && (
                <a className="social" href={socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                  <IconFacebook />
                </a>
              )}
              {socials.instagram && (
                <a className="social" href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <IconInstagram />
                </a>
              )}
              {socials.youtube && (
                <a className="social" href={socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
                  <IconYouTube />
                </a>
              )}
              <a className="social" href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <IconWhatsApp />
              </a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul className="links">
              {quick.map((q) => (
                <li key={q.to}>
                  <Link to={q.to}>{q.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact Us</h4>
            <ul className="info-list">
              <li>
                <IconPhone />
                <a href={tel}>{phone}</a>
              </li>
              {branches.map((b) => (
                <li key={b.slug}>
                  <IconPin />
                  <span>
                    <Link to={`/branches/${b.slug}`} style={{ color: "var(--text)", fontWeight: 600 }}>
                      {b.navLabel}
                    </Link>
                    <br />
                    {b.address}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Map Location</h4>
            <iframe
              className="map"
              title="Map of Evolution Fitness, KS Layout"
              src={`https://www.google.com/maps?q=${encodeURIComponent(branches[0].mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} Evolution Fitness. All Rights Reserved.</div>
      </footer>

      <FloatContact />
    </>
  );
}
