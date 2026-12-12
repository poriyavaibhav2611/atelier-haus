"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { EDITORIAL_EASE } from "./Reveal";

const LEFT_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

function StaggeredHoverText({ text }) {
  return (
    <span className="relative inline-flex overflow-hidden leading-none">
      <span className="inline-flex">
        {text.split("").map((char, i) => (
          <span
            key={`top-${i}`}
            style={{ transitionDelay: `${i * 20}ms` }}
            className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
      <span
        aria-hidden="true"
        className="inline-flex absolute inset-0"
      >
        {text.split("").map((char, i) => (
          <span
            key={`bot-${i}`}
            style={{ transitionDelay: `${i * 20}ms` }}
            className="inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (currentY > 90 && currentY > lastScrollY.current) {
        setHidden(true);
      } else if (currentY < lastScrollY.current) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !mobileOpen ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${scrolled
          ? "bg-[#F5F1E9]/95 backdrop-blur-md border-b border-[#B6A28A]/60 py-4"
          : "bg-[#F5F1E9]/90 backdrop-blur-sm border-b border-[#C9C1B4] py-5"
          }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-14 grid grid-cols-2 md:grid-cols-3 items-center">
          {/* Left Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {LEFT_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative text-[11px] uppercase tracking-[0.2em] transition-colors py-1 ${active
                    ? "text-[#292823]"
                    : "text-[#77736B] hover:text-[#292823]"
                    }`}
                >
                  <StaggeredHoverText text={link.label} />
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#292823]"
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Centered Brand Wordmark */}
          <div className="md:text-center">
            <Link
              href="/"
              className="font-serif text-xl md:text-2xl tracking-[0.16em] uppercase text-[#292823] hover:opacity-75 transition-opacity"
            >
              Atelier Haus
            </Link>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center justify-end gap-7">
            <Link
              href="/contact"
              className={`group text-[11px] uppercase tracking-[0.2em] transition-colors py-1 ${pathname === "/contact"
                ? "text-[#292823]"
                : "text-[#77736B] hover:text-[#292823]"
                }`}
            >
              <StaggeredHoverText text="Contact" />
            </Link>
            <Link
              href="/get-estimate"
              className="group text-[11px] uppercase tracking-[0.2em] px-5 py-2.5 border border-[#292823] text-[#292823] hover:bg-[#292823] hover:text-[#F5F1E9] transition-colors duration-300"
            >
              <StaggeredHoverText text="Get Estimate" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex justify-end md:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="p-2 -mr-2 text-[#292823]"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#F5F1E9] flex flex-col justify-between p-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="font-serif text-xl tracking-[0.16em] uppercase text-[#292823]"
              >
                Atelier Haus
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 -mr-2 text-[#292823]"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-6 my-auto"
            >
              {[
                { href: "/", label: "Home" },
                ...LEFT_LINKS,
                { href: "/contact", label: "Contact" },
              ].map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 * idx,
                    duration: 0.45,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <Link
                    href={link.href}
                    className={`font-serif text-4xl tracking-tight block ${pathname === link.href
                      ? "text-[#292823] italic"
                      : "text-[#77736B]"
                      }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.45, ease: EDITORIAL_EASE }}
                className="pt-4"
              >
                <Link
                  href="/get-estimate"
                  className="inline-block text-xs uppercase tracking-[0.2em] px-7 py-4 bg-[#292823] text-[#F5F1E9]"
                >
                  Get Estimate
                </Link>
              </motion.div>
            </nav>

            <div className="border-t border-[#DED8CD] pt-6 text-xs text-[#77736B] flex justify-between">
              <span>Spaces That Feel Like Home.</span>
              <span>studio@atelierhaus.com</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
