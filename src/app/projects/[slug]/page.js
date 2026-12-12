import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal, ImageReveal, ParallaxImage } from "@/components/Reveal";
import { PROJECTS } from "@/data/siteData";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = PROJECTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto">
      <Reveal>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#77736B] hover:text-[#292823] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Projects
        </Link>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-3">
              {project.category} — {project.year}
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06]">
              {project.title}
            </h1>
          </Reveal>
        </div>
        <div className="lg:col-span-5 grid grid-cols-2 gap-6 border-t border-[#DED8CD] pt-5 text-sm">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B]">
              Location
            </p>
            <p className="mt-1">{project.location}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B]">
              Area
            </p>
            <p className="mt-1">{project.area}</p>
          </div>
          <div className="col-span-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B]">
              Scope
            </p>
            <p className="mt-1">{project.scope}</p>
          </div>
        </div>
      </div>

      <ImageReveal className="aspect-[16/9] bg-[#EAE4D9] mb-20">
        <ParallaxImage
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full"
          offset={32}
        />
      </ImageReveal>

      {/* Editorial Narrative */}
      <div className="max-w-3xl mx-auto mb-20 space-y-6">
        <Reveal>
          <p className="font-serif text-2xl sm:text-3xl leading-[1.35] text-[#292823]">
            {project.summary}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-base text-[#77736B] leading-relaxed">
            {project.narrative}
          </p>
        </Reveal>
      </div>

      {/* Challenge & Creative Direction */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-[#DED8CD] pt-14 mb-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#B6A28A] mb-3">
            01 / Design Challenge
          </p>
          <p className="text-base text-[#77736B] leading-relaxed">
            {project.challenge}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#829078] mb-3">
            02 / Creative Direction
          </p>
          <p className="text-base text-[#77736B] leading-relaxed">
            {project.direction}
          </p>
        </Reveal>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {project.gallery.slice(1).map((img, i) => (
          <ImageReveal
            key={i}
            delay={i * 0.1}
            className="aspect-[4/3] bg-[#EAE4D9]"
          >
            <img
              src={img}
              alt={`${project.title} detail ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </ImageReveal>
        ))}
      </div>

      {/* Spatial Planning, Lighting & Outcome */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[#DED8CD] pt-14 mb-24">
        <Reveal>
          <h2 className="font-serif text-2xl mb-3">Spatial Planning</h2>
          <p className="text-sm text-[#77736B] leading-relaxed">
            {project.spatialPlanning}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-serif text-2xl mb-3">Lighting &amp; Atmosphere</h2>
          <p className="text-sm text-[#77736B] leading-relaxed">
            {project.lightingAndAtmosphere}
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <h2 className="font-serif text-2xl mb-3">Final Outcome</h2>
          <p className="text-sm text-[#77736B] leading-relaxed">
            {project.outcome}
          </p>
        </Reveal>
      </div>

      {/* Related Projects */}
      <div className="border-t border-[#DED8CD] pt-16 mb-20">
        <Reveal className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-2">
            Continue Exploring
          </p>
          <h2 className="font-serif text-3xl">Related Residences</h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {relatedProjects.map((rel, idx) => (
            <Reveal key={rel.slug} delay={idx * 0.08}>
              <Link href={`/projects/${rel.slug}`} className="group block">
                <div className="aspect-[16/10] overflow-hidden bg-[#EAE4D9] mb-4">
                  <img
                    src={rel.coverImage}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-2xl group-hover:text-[#77736B] transition-colors">
                    {rel.title}
                  </h3>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#77736B]">
                    {rel.location}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Consultation CTA */}
      <div className="border-t border-[#DED8CD] pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B]">
            Interested in a similar transformation?
          </p>
          <h3 className="font-serif text-3xl mt-1">
            Start a conversation with us.
          </h3>
        </div>
        <Link
          href="/get-estimate"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] px-7 py-4 bg-[#292823] text-[#F5F1E9] hover:bg-[#3f3d36] transition-colors"
        >
          Request Estimate <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
