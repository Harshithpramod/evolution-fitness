import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { branches } from "../data/branches";
import { IconChat, IconPhone, IconWhatsApp } from "./icons";
import { ease } from "./ui";

const phone = branches[0].phone;
const tel = `tel:${phone.replace(/\s/g, "")}`;
const wa = `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Evolution Fitness, I'd like to know more.")}`;

/** Bottom-right message button. Hover (or tap on touch screens) reveals WhatsApp and Call options. */
export default function FloatContact() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    window.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div
      className="float-contact"
      ref={ref}
      onMouseEnter={() => matchMedia("(hover: hover)").matches && setOpen(true)}
      onMouseLeave={() => matchMedia("(hover: hover)").matches && setOpen(false)}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            className="fc-options"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease }}
          >
            <a className="fc-option wa" href={wa} target="_blank" rel="noreferrer">
              <span className="fc-label">WhatsApp</span>
              <i>
                <IconWhatsApp />
              </i>
            </a>
            <a className="fc-option call" href={tel}>
              <span className="fc-label">Call {phone}</span>
              <i>
                <IconPhone />
              </i>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <button className={`fc-main ${open ? "open" : ""}`} aria-label="Contact us" aria-expanded={open} onClick={() => setOpen(!open)}>
        <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.25 }} style={{ display: "grid" }}>
          {open ? <span className="fc-x">×</span> : <IconChat />}
        </motion.span>
      </button>
    </div>
  );
}
