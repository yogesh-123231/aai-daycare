/**
 * DonateModal: centered animated popup for bank transfer & UPI QR donation.
 * Intercepts clicks on any link to /support/donate so every Donate button opens it.
 */
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { site } from "@/data/site";

const bankDetails = [
  { label: "Bank name", value: "Canara Bank" },
  { label: "Account no.", value: "120038569857" },
  { label: "IFSC", value: "CNRB0008122" },
  { label: "MICR", value: "402015003" },
];

export default function DonateModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onClick = (e) => {
      const anchor = e.target.closest?.('a[href="/support/donate"]');
      if (anchor) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Donate to Aai Day Care"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-[clamp(1rem,3vw,2rem)] backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[calc(100svh-2*clamp(1rem,3vw,2rem))] w-full max-w-[clamp(20rem,58vw,50rem)] auto-rows-max overflow-y-auto overscroll-contain rounded-[clamp(1.25rem,2vw,1.75rem)] bg-white shadow-2xl md:grid-cols-[1.1fr_0.9fr]"
          >
            {/* Left: Bank transfer details */}
            <div className="p-[clamp(1.5rem,3vw,2.75rem)]">
              <div className="relative h-12 w-28">
                <Image
                  src={site.logo}
                  alt={site.name}
                  fill
                  sizes="112px"
                  className="object-contain object-left"
                />
              </div>

              <h2 className="mt-[clamp(0.9rem,1.6vw,1.25rem)] font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-extrabold leading-tight text-violet-dark">
                Your gift, their future.
              </h2>

              <p className="mt-[clamp(0.6rem,1.2vw,1rem)] text-[clamp(0.7rem,0.8vw,0.8rem)] font-bold uppercase tracking-widest text-violet">
                Bank transfer details
              </p>

              <dl className="mt-[clamp(0.75rem,1.4vw,1.1rem)] divide-y divide-violet/10">
                {bankDetails.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-[clamp(0.55rem,1vw,0.85rem)] text-[clamp(0.85rem,0.95vw,0.98rem)]"
                  >
                    <dt className="text-ink/65">{item.label}</dt>
                    <dd className="font-bold text-violet-dark">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right: QR code & UPI */}
            <div className="relative flex flex-col items-center justify-center overflow-hidden bg-violet-dark p-[clamp(1.5rem,3vw,2.5rem)] text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-[4vw] -top-[4vw] h-[14vw] w-[14vw] rounded-full bg-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[4vw] -left-[4vw] h-[10vw] w-[10vw] rounded-full bg-violet/40"
              />

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close donation popup"
                className="absolute right-[clamp(0.75rem,1.4vw,1.15rem)] top-[clamp(0.75rem,1.4vw,1.15rem)] z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/15 max-lg:size-11"
              >
                ×
              </button>

              <p className="relative z-10 font-display text-[clamp(1.2rem,1.8vw,1.5rem)] font-bold">
                Scan to donate
              </p>

              <div className="relative z-10 mt-[clamp(0.9rem,1.6vw,1.25rem)] rounded-[clamp(0.85rem,1.4vw,1.25rem)] bg-white p-[clamp(0.65rem,1.1vw,0.9rem)] shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=336845975@cnrb%26pn=Aai%20Day%20Care"
                  alt="UPI QR code for 336845975@cnrb"
                  className="h-[clamp(9rem,14vw,12rem)] w-[clamp(9rem,14vw,12rem)]"
                />
              </div>

              <div className="relative z-10 mt-[clamp(0.9rem,1.6vw,1.25rem)] rounded-full bg-white/15 px-[clamp(0.9rem,1.5vw,1.25rem)] py-[clamp(0.35rem,0.6vw,0.5rem)] text-[clamp(0.78rem,0.9vw,0.9rem)] font-semibold">
                <span className="text-white/75">UPI </span>
                <span className="font-bold text-sun">336845975@cnrb</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
