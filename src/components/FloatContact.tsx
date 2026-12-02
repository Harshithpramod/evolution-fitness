import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { branches, whatsappUrl } from "../data/branches";
import { IconChat, IconPhone, IconWhatsApp } from "./icons";
import { ease } from "./ui";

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
            {branches.map((branch) => {
              const label = branch.slug === "kumaraswamy-layout" ? "KS Layout" : "Kanakapura Road";
              const phone = branch.phone.replace(/\s/g, "");
              return (
                <div className="fc-branch-options" key={branch.slug}>
                  <a
                    className="fc-option wa"
                    href={whatsappUrl(branch, "Hi Evolution Fitness, I'd like to know more.")}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`WhatsApp ${label}, ${branch.phone}`}
                  >
                    <span className="fc-label">{label} · {branch.phone}</span>
                    <i>
                      <IconWhatsApp />
                    </i>
                  </a>
                  <a className="fc-option call" href={`tel:${phone}`} aria-label={`Call ${label}, ${branch.phone}`}>
                    <span className="fc-label">Call {label}</span>
                    <i>
                      <IconPhone />
                    </i>
                  </a>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        className={`fc-main ${open ? "open" : ""}`}
        aria-label="Contact us"
        aria-expanded={open}
        onClick={() => setOpen(matchMedia("(hover: hover)").matches ? true : !open)}
      >
        <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.25 }} style={{ display: "grid" }}>
          {open ? <span className="fc-x">×</span> : <IconChat />}
        </motion.span>
      </button>
    </div>
  );
}
