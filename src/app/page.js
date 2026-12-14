import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import IntroSplash from "@/components/IntroSplash";
import {
  Reveal,
  HeroReveal,
  RevealText,
  ImageReveal,
  PerspectiveImage3D,
  ScrollProgress,
  HairlineDivider,
  MarqueeStrip,
  StaggeredHoverText,
} from "@/components/Reveal";
import {
  HERO_IMAGE,
  INTRO_IMAGE,
  PHILOSOPHY_IMAGE,
  PHILOSOPHY_PILLARS,
  PROJECTS,
  SERVICES,
  PROCESS_STEPS,
  MATERIALS,
  TESTIMONIALS,
} from "@/data/siteData";

export default function HomePage() {
  return (
    <div className="bg-[#F5F1E9] text-[#292823]">
      <IntroSplash />
      <ScrollProgress />
      {/* 1. Hero Section */}
      <section className="relative pt-28 md:pt-36 pb-20 md:pb-28 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:pt-4">
            <HeroReveal direction="left" initialDelay={1.55} duration={0.8}>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#77736B] mb-5 flex items-center gap-3">
                <span className="w-6 h-[1px] bg-[#B6A28A]" />
                Interior Architecture &amp; Design Studio
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.75rem] leading-[1.02] tracking-[-0.02em] text-[#292823] mb-6">
                Spaces That Feel
                <br />
                <span className="italic font-light text-[#77736B]">
                  Like Home.
                </span>
              </h1>
              <p className="text-base md:text-lg text-[#77736B] leading-relaxed mb-8 max-w-lg">
                We craft serene, tactile residences rooted in natural light,
                honest materials, and quiet architectural proportion—balancing
                custom millwork, hand-troweled plaster, and warm natural stone
                to create homes that age with effortless grace.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/projects"
                  className="group text-xs uppercase tracking-[0.2em] px-7 py-4 bg-[#292823] text-[#F5F1E9] hover:bg-[#3f3d36] transition-colors duration-300"
                >
                  <StaggeredHoverText text="View Selected Work" />
                </Link>
                <Link
                  href="/get-estimate"
                  className="group text-xs uppercase tracking-[0.2em] text-[#292823] border-b border-[#292823] pb-1 hover:text-[#77736B] hover:border-[#77736B] transition-colors"
                >
                  <StaggeredHoverText text="Start a Project" />
                </Link>
              </div>
              <div className="mt-12 pt-6 border-t border-[#DED8CD] grid grid-cols-2 gap-6 text-xs text-[#77736B]">
                <div>
                  <p className="uppercase tracking-[0.18em] text-[#B6A28A] mb-1">
                    Practice
                  </p>
                  <p>Interior Architecture &amp; FF&amp;E</p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.18em] text-[#B6A28A] mb-1">
                    Studio
                  </p>
                  <p>New York — By Appointment</p>
                </div>
              </div>
            </HeroReveal>
          </div>

          <div className="lg:col-span-7">
            <HeroReveal direction="right" initialDelay={1.65} duration={0.9} className="relative group">
              <div className="relative w-full aspect-[4/3] lg:aspect-[5/4] bg-[#EAE4D9] overflow-hidden">
                <PerspectiveImage3D
                  src={HERO_IMAGE}
                  alt="Sunlit minimalist living room designed by Atelier Haus"
                  className="w-full h-full"
                  imgClassName="group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 md:p-8 bg-gradient-to-t from-[#292823]/45 via-[#292823]/10 to-transparent opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out flex items-end justify-between">
                  <div className="text-[#F5F1E9]">
                    <p className="text-[10px] uppercase tracking-[0.25em] opacity-80">
                      Featured Residence
                    </p>
                    <p className="font-serif text-xl md:text-2xl">
                      Sunlit Living &amp; Natural Oak
                    </p>
                  </div>
                  <Link
                    href="/projects"
                    className="group/btn pointer-events-auto inline-flex items-center text-[10px] uppercase tracking-[0.22em] text-[#F5F1E9] border-b border-[#F5F1E9]/70 pb-0.5 hover:border-[#F5F1E9] transition-colors duration-300"
                  >
                    <span className="relative inline-flex overflow-hidden leading-none">
                      <span className="inline-flex">
                        {"Explore Projects".split("").map((char, i) => (
                          <span
                            key={`top-${i}`}
                            style={{ transitionDelay: `${i * 20}ms` }}
                            className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full"
                          >
                            {char === " " ? "\u00A0" : char}
                          </span>
                        ))}
                      </span>
                      <span aria-hidden="true" className="inline-flex absolute inset-0">
                        {"Explore Projects".split("").map((char, i) => (
                          <span
                            key={`bot-${i}`}
                            style={{ transitionDelay: `${i * 20}ms` }}
                            className="inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-y-0"
                          >
                            {char === " " ? "\u00A0" : char}
                          </span>
                        ))}
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#77736B]">
                <span>New York — Residential Architecture</span>
                <span>Scroll to Explore</span>
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* 2. Studio Introduction */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto border-t border-[#DED8CD]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <Reveal direction="left">
              <div className="aspect-[4/5] bg-[#EAE4D9] border border-[#DED8CD] overflow-hidden group">
                <PerspectiveImage3D
                  src={INTRO_IMAGE}
                  alt="Warm oak and linen interior detail"
                  className="w-full h-full"
                  imgClassName="group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal direction="right" className="space-y-6">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B]">
                The Studio
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12]">
                Architecture of quiet warmth and enduring restraint.
              </h2>
              <p className="text-base md:text-lg text-[#77736B] leading-relaxed">
                ATELIER HAUS is a residential interior architecture and design
                practice. We approach every home as a singular composition—balancing
                spatial clarity with the warmth of hand-troweled plaster,
                unlacquered brass, and natural stone.
              </p>
              <p className="text-base text-[#77736B] leading-relaxed">
                From initial architectural planning to bespoke millwork and
                final object placement, every detail is calibrated to support
                calm, restorative daily living.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#292823] border-b border-[#292823] pb-1 hover:text-[#77736B] hover:border-[#77736B] transition-colors"
              >
                About Our Practice <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Sticky Storytelling: Design Philosophy & Approach */}
      <section className="bg-[#EAE4D9] py-24 md:py-32 px-6 md:px-10 lg:px-14 border-t border-[#DED8CD]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <Reveal direction="left">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B]">
                Design Philosophy
              </p>
            </Reveal>
            <Reveal direction="left" delay={0.08}>
              <blockquote className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.14] text-[#292823]">
                &ldquo;Luxury is not excess. It is the quiet harmony of light,
                proportion, and materials that age with grace.&rdquo;
              </blockquote>
            </Reveal>
            <Reveal direction="left" delay={0.14}>
              <p className="text-sm md:text-base text-[#77736B] leading-relaxed">
                We resist fleeting trends in favor of spaces that feel grounded
                the day you move in—and even more personal ten years later.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-16">
            <Reveal direction="right">
              <ImageReveal className="aspect-[4/5] bg-[#DED8CD] group">
                <PerspectiveImage3D
                  src={PHILOSOPHY_IMAGE}
                  alt="Calm architectural living space with natural light"
                  className="w-full h-full"
                  imgClassName="group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                />
              </ImageReveal>
            </Reveal>

            <div className="divide-y divide-[#DED8CD] border-t border-b border-[#DED8CD]">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.number} direction="right" delay={idx * 0.08}>
                  <div className="py-8 space-y-3">
                    <span className="text-xs tracking-[0.2em] text-[#829078] block">
                      {pillar.number}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#77736B] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Selected Projects */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto border-t border-[#DED8CD]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-3">
              Selected Portfolio
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl">Recent Residences</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#292823] border-b border-[#292823] pb-1 hover:text-[#77736B] hover:border-[#77736B] transition-colors"
            >
              All Projects <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {PROJECTS.map((project, idx) => (
            <Reveal
              key={project.slug}
              delay={idx * 0.08}
              direction={idx % 2 === 0 ? "left" : "right"}
            >
              <Link href={`/projects/${project.slug}`} className="group block">
                <PerspectiveImage3D
                  src={project.coverImage}
                  alt={project.title}
                  className={`bg-[#EAE4D9] mb-5 ${
                    idx % 2 === 1 ? "md:mt-12 aspect-[4/5]" : "aspect-[5/4]"
                  }`}
                  imgClassName="group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
                <Reveal
                  delay={idx * 0.08 + 0.08}
                  direction={idx % 2 === 0 ? "left" : "right"}
                >
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#DED8CD] pb-3">
                    <h3 className="font-serif text-2xl sm:text-3xl group-hover:text-[#77736B] transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs uppercase tracking-[0.18em] text-[#77736B] shrink-0">
                      {project.location}
                    </span>
                  </div>
                  <p className="text-sm text-[#77736B] mt-3 leading-relaxed max-w-lg">
                    {project.summary}
                  </p>
                </Reveal>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Services Presentation */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto border-t border-[#DED8CD]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Reveal direction="left">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-3">
                Disciplines
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl leading-[1.15] mb-4">
                Thoughtful from blueprint to final object.
              </h2>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#292823] border-b border-[#292823] pb-1 mt-2 hover:text-[#77736B] transition-colors"
              >
                Explore Services <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#DED8CD] border-t border-b border-[#DED8CD]">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.number} delay={idx * 0.08} direction="right">
                <div className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                  <span className="sm:col-span-2 text-xs tracking-[0.2em] text-[#B6A28A]">
                    {service.number}
                  </span>
                  <div className="sm:col-span-4">
                    <h3 className="font-serif text-2xl">{service.title}</h3>
                  </div>
                  <p className="sm:col-span-6 text-sm text-[#77736B] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Process (7-Step Editorial Journey) */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto border-t border-[#DED8CD]">
        <Reveal className="mb-14">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-3">
            How We Work
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl">The Client Journey</h2>
        </Reveal>

        <div id="client-journey" className="divide-y divide-[#DED8CD] border-t border-b border-[#DED8CD]">
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.05}>
              <Link
                href={`/process/${item.slug}`}
                className="group py-6 md:py-8 px-3 -mx-3 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline hover:bg-[#EAE4D9]/60 transition-colors duration-300"
              >
                  <span className="md:col-span-2 text-xs tracking-[0.2em] text-[#829078]">
                    {item.step}
                  </span>
                  <h3 className="md:col-span-4 font-serif text-2xl group-hover:translate-x-2 transition-transform duration-300">
                    {item.title}
                  </h3>
                  <p className="md:col-span-5 text-sm text-[#77736B] leading-relaxed">
                    {item.description}
                  </p>
                  <span className="hidden md:flex md:col-span-1 justify-end text-[#77736B] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              </Reveal>
          ))}
        </div>
      </section>

      {/* 7. Materials & Finishes */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto border-t border-[#DED8CD]">
        <Reveal className="mb-14">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-3">
            Material Library
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl">
            Honest Surfaces &amp; Finishes
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MATERIALS.map((mat, idx) => (
            <Reveal key={mat.name} delay={idx * 0.07}>
              <div className="group">
                <ImageReveal className="aspect-[3/4] bg-[#EAE4D9] border border-[#DED8CD] mb-4">
                  <img
                    src={mat.image}
                    alt={mat.name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </ImageReveal>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#B6A28A]">
                  {mat.origin}
                </p>
                <h3 className="font-serif text-xl mt-1">{mat.name}</h3>
                <p className="text-sm text-[#77736B] mt-1.5 leading-relaxed">
                  {mat.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8. Editorial Marquee & Testimonials */}
      <MarqueeStrip />
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto">
        <Reveal className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B]">
            Client Perspectives
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={t.author} delay={idx * 0.1}>
              <div className="space-y-5">
                <p className="font-serif text-2xl sm:text-3xl leading-[1.3] text-[#292823]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="text-xs uppercase tracking-[0.18em] text-[#77736B]">
                  {t.author} — {t.project}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 9. Final Consultation CTA */}
      <section className="bg-[#EAE4D9] border-t border-[#DED8CD] py-24 md:py-32 px-6 md:px-10 lg:px-14">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B]">
              Begin a Conversation
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
              Ready to shape a space that feels unmistakably yours?
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="pt-4 flex flex-wrap justify-center gap-5">
              <Link
                href="/get-estimate"
                className="group text-xs uppercase tracking-[0.2em] px-8 py-4 bg-[#292823] text-[#F5F1E9] hover:bg-[#3f3d36] transition-colors"
              >
                <StaggeredHoverText text="Request an Estimate" />
              </Link>
              <Link
                href="/contact"
                className="group text-xs uppercase tracking-[0.2em] px-8 py-4 border border-[#292823] text-[#292823] hover:bg-[#292823] hover:text-[#F5F1E9] transition-colors"
              >
                <StaggeredHoverText text="Contact Studio" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
