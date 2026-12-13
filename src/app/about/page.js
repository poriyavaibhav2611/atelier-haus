import Link from "next/link";
import { Reveal, ImageReveal } from "@/components/Reveal";
import { PHILOSOPHY_IMAGE } from "@/data/siteData";

export const metadata = {
  title: "About",
  description:
    "Learn about ATELIER HAUS, our architectural philosophy, and our approach to warm, timeless residential interiors.",
};

export default function AboutPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto">
      <div className="max-w-3xl mb-16 md:mb-24">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-4">
            About the Studio
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08]">
            We design homes that hold stillness, light, and daily ritual.
          </h1>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
        <div className="lg:col-span-6">
          <ImageReveal className="aspect-[4/5] bg-[#EAE4D9]">
            <img
              src="https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=85"
              alt="Atelier Haus studio aesthetic"
              className="w-full h-full object-cover"
            />
          </ImageReveal>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 space-y-6">
          <Reveal>
            <h2 className="font-serif text-3xl sm:text-4xl">
              Quiet architecture, tactile living.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-base text-[#77736B] leading-relaxed">
              Founded in New York, ATELIER HAUS is a multidisciplinary interior
              architecture and design practice. We partner with homeowners,
              architects, and artisans to craft residences defined by calm
              proportions and honest materiality.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-base text-[#77736B] leading-relaxed">
              Every project begins with how a space feels at dawn and at dusk—how
              daylight grazes a limewashed wall, how oak warms underfoot, and
              how rooms invite gathering without visual clutter.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="border-t border-[#DED8CD] pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B]">
              Our Ethos
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3">
              Restraint as a form of generosity.
            </h2>
            <p className="text-base text-[#77736B] leading-relaxed mt-4">
              By editing away the unnecessary, we leave room for what matters:
              natural stone, bespoke millwork, and pieces chosen to endure
              across generations.
            </p>
            <div className="pt-6">
              <Link
                href="/projects"
                className="text-xs uppercase tracking-[0.2em] px-7 py-3.5 bg-[#292823] text-[#F5F1E9] hover:bg-[#3f3d36] transition-colors inline-block"
              >
                Explore Our Work
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ImageReveal className="aspect-[16/10] bg-[#EAE4D9]">
            <img
              src={PHILOSOPHY_IMAGE}
              alt="Minimalist living space with natural textures"
              className="w-full h-full object-cover"
            />
          </ImageReveal>
        </div>
      </div>
    </div>
  );
}
