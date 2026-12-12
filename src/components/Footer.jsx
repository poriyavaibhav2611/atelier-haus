import Link from "next/link";
import { StaggeredHoverText } from "./Reveal";

export default function Footer() {
  return (
    <footer className="bg-[#EAE4D9] border-t border-[#DED8CD] text-[#292823]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-14 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="font-serif text-2xl tracking-[0.14em] uppercase block hover:opacity-75 transition-opacity"
            >
              Atelier Haus
            </Link>
            <p className="text-sm text-[#77736B] max-w-sm leading-relaxed">
              Spaces That Feel Like Home. An interior architecture and design
              studio dedicated to quiet luxury, natural materiality, and
              timeless residential living.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B]">
              Studio
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/projects" className="group inline-block hover:text-[#77736B] transition-colors">
                  <StaggeredHoverText text="Projects" />
                </Link>
              </li>
              <li>
                <Link href="/services" className="group inline-block hover:text-[#77736B] transition-colors">
                  <StaggeredHoverText text="Services" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="group inline-block hover:text-[#77736B] transition-colors">
                  <StaggeredHoverText text="About" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="group inline-block hover:text-[#77736B] transition-colors">
                  <StaggeredHoverText text="Contact" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B]">
              Inquiries
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/get-estimate" className="group inline-block hover:text-[#77736B] transition-colors">
                  <StaggeredHoverText text="Get Estimate" />
                </Link>
              </li>
              <li>
                <a
                  href="mailto:studio@atelierhaus.com"
                  className="group inline-block hover:text-[#77736B] transition-colors"
                >
                  <StaggeredHoverText text="studio@atelierhaus.com" />
                </a>
              </li>
              <li className="text-[#77736B]">+1 (212) 555-0194</li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B]">
              Atelier
            </p>
            <p className="text-sm text-[#77736B] leading-relaxed">
              412 Mercer Street, Suite 4B
              <br />
              New York, NY 10013
              <br />
              By appointment only
            </p>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#DED8CD] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#77736B]">
          <p>© {new Date().getFullYear()} ATELIER HAUS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="group inline-block hover:text-[#292823] transition-colors">
              <StaggeredHoverText text="Privacy Policy" />
            </Link>
            <Link href="/terms-and-conditions" className="group inline-block hover:text-[#292823] transition-colors">
              <StaggeredHoverText text="Terms & Conditions" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
