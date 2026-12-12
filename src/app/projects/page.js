import Link from "next/link";
import { ImageReveal, Reveal } from "@/components/Reveal";
import { PROJECTS } from "@/data/siteData";

export const metadata = {
  title: "Projects",
  description:
    "Selected residential interior architecture and design projects by ATELIER HAUS.",
};

export default function ProjectsPage() {
  const triptychImages = PROJECTS.slice(0, 3).map((p) => ({
    src: p.coverImage,
    alt: p.title,
  }));

  return (
    <div className="pt-28 md:pt-36 pb-24">
      {/* Triptych Hero inspired by editorial Spaces presentation */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-14 mb-16 md:mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-10">
          {triptychImages.map((img, i) => (
            <ImageReveal
              key={img.alt}
              delay={i * 0.08}
              className="aspect-[4/3] md:aspect-[4/5] bg-[#EAE4D9]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
            </ImageReveal>
          ))}
        </div>

        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-2">
            Portfolio | Spaces
          </p>
          <h1 className="font-serif italic text-5xl sm:text-7xl leading-[1.04]">
            Selected Residences
          </h1>
        </Reveal>
      </section>

      {/* Editorial Project Bands */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-14 divide-y divide-[#DED8CD] border-t border-[#DED8CD]">
        {PROJECTS.map((project, idx) => (
          <div key={project.slug} className="py-16 md:py-24">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group inline-flex flex-wrap items-baseline gap-3"
                >
                  <h2 className="text-2xl sm:text-3xl uppercase tracking-[0.12em] font-sans font-normal group-hover:text-[#77736B] transition-colors">
                    {project.title}
                  </h2>
                  <span className="font-serif italic text-2xl sm:text-3xl text-[#77736B]">
                    {project.location}
                  </span>
                </Link>
                <span className="text-xs uppercase tracking-[0.2em] text-[#B6A28A]">
                  {project.category} — {project.year}
                </span>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* 2-Column Architectural Photography */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link href={`/projects/${project.slug}`} className="group block">
                  <ImageReveal className="aspect-[4/5] bg-[#EAE4D9]">
                    <img
                      src={project.gallery[0]}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                  </ImageReveal>
                </Link>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <ImageReveal delay={0.1} className="aspect-[4/5] bg-[#EAE4D9]">
                    <img
                      src={project.gallery[1] || project.coverImage}
                      alt={`${project.title} interior`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                  </ImageReveal>
                </Link>
              </div>

              {/* Right-hand Editorial Narrative */}
              <div className="lg:col-span-4 space-y-6 lg:pl-4">
                <Reveal delay={0.1}>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#B6A28A] mb-2">
                    Context &amp; Challenge
                  </p>
                  <p className="text-sm text-[#77736B] leading-relaxed">
                    {project.challenge}
                  </p>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#829078] mb-2">
                    Approach &amp; Craft
                  </p>
                  <p className="text-sm text-[#77736B] leading-relaxed">
                    {project.direction}
                  </p>
                </Reveal>
                <Reveal delay={0.22}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-block text-xs uppercase tracking-[0.2em] text-[#292823] border-b border-[#292823] pb-1 hover:text-[#77736B] hover:border-[#77736B] transition-colors"
                  >
                    Read Case Study
                  </Link>
                </Reveal>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
