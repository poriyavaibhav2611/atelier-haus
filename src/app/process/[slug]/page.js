import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  Reveal,
  ImageReveal,
  ParallaxImage,
  PerspectiveImage3D,
  StaggeredHoverText,
} from "@/components/Reveal";
import { PROCESS_STEPS, MATERIALS } from "@/data/siteData";

export function generateStaticParams() {
  return PROCESS_STEPS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = PROCESS_STEPS.find((s) => s.slug === slug);
  if (!item) return { title: "Process Step Not Found" };
  return {
    title: `${item.step} ${item.title}`,
    description: item.description,
  };
}

export default async function ProcessDetailPage({ params }) {
  const { slug } = await params;
  const currentIndex = PROCESS_STEPS.findIndex((s) => s.slug === slug);
  const item = PROCESS_STEPS[currentIndex];

  if (!item) {
    notFound();
  }

  const nextStep = PROCESS_STEPS[(currentIndex + 1) % PROCESS_STEPS.length];
  const prevStep =
    PROCESS_STEPS[
      (currentIndex - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length
    ];
  const studyImages = item.gallery || [
    {
      src: MATERIALS[currentIndex % MATERIALS.length].image,
      caption: MATERIALS[currentIndex % MATERIALS.length].name,
      sub: MATERIALS[currentIndex % MATERIALS.length].origin,
    },
    {
      src: MATERIALS[(currentIndex + 1) % MATERIALS.length].image,
      caption: MATERIALS[(currentIndex + 1) % MATERIALS.length].name,
      sub: MATERIALS[(currentIndex + 1) % MATERIALS.length].origin,
    },
  ];

  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto">
      <Reveal>
        <Link
          href="/#client-journey"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#77736B] hover:text-[#292823] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Client Journey
        </Link>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
        <div className="lg:col-span-8">
          <Reveal direction="left">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#829078] mb-3">
              Phase {item.step} — Client Journey
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06]">
              {item.title}
            </h1>
          </Reveal>
        </div>
        <div className="lg:col-span-4">
          <Reveal direction="right">
            <p className="font-serif italic text-xl sm:text-2xl text-[#77736B]">
              {item.subtitle}
            </p>
          </Reveal>
        </div>
      </div>

      <ImageReveal className="aspect-[16/9] bg-[#EAE4D9] border border-[#DED8CD] mb-20">
        <ParallaxImage
          src={item.image}
          alt={item.title}
          className="w-full h-full"
          offset={32}
        />
      </ImageReveal>

      {/* Overview & Deliverables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-[#DED8CD] pt-14 mb-20">
        <div className="lg:col-span-7 space-y-5">
          <Reveal direction="left">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B6A28A]">
              01 / Phase Overview
            </p>
            <p className="text-base md:text-lg text-[#77736B] leading-relaxed mt-3">
              {item.overview}
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <Reveal direction="right">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#829078] mb-4">
              Key Deliverables
            </p>
            <ul className="space-y-3 text-sm text-[#292823]">
              {item.deliverables.map((del) => (
                <li
                  key={del}
                  className="flex items-center gap-3 border-b border-[#DED8CD] pb-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#829078] shrink-0" />
                  {del}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* Studio Focus & Client Collaboration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-[#DED8CD] pt-14 mb-20">
        <Reveal direction="left">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B6A28A] mb-3">
            02 / Studio Focus
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4">
            Architectural clarity before ornament.
          </h2>
          <p className="text-sm md:text-base text-[#77736B] leading-relaxed">
            During {item.title.toLowerCase()}, our team prioritizes proportion,
            natural daylight, and tactile honesty—ensuring every decision
            supports how the residence will feel years from now.
          </p>
        </Reveal>
        <Reveal direction="right" delay={0.08}>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#829078] mb-3">
            03 / Client Collaboration
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4">
            Transparent, unhurried review.
          </h2>
          <p className="text-sm md:text-base text-[#77736B] leading-relaxed">
            We present clear drawings, physical material samples, and
            thoughtful options so you feel confident at every milestone without
            being overwhelmed by technical noise.
          </p>
        </Reveal>
      </div>

      {/* Visual Study */}
      <div className="mb-24">
        <Reveal className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#77736B]">
            Material &amp; Spatial Reference
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {studyImages.map((imgItem, idx) => (
            <Reveal key={imgItem.caption} direction={idx === 0 ? "left" : "right"}>
              <div className="aspect-[4/3] bg-[#EAE4D9] border border-[#DED8CD] overflow-hidden mb-4">
                <PerspectiveImage3D
                  src={imgItem.src}
                  alt={imgItem.caption}
                  className="w-full h-full"
                />
              </div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#B6A28A]">
                {imgItem.sub}
              </p>
              <h3 className="font-serif text-xl mt-1">{imgItem.caption}</h3>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Next / Previous Phase Navigation */}
      <div className="bg-[#EAE4D9] p-8 md:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B]">
            Next Phase — {nextStep.step}
          </p>
          <h2 className="font-serif text-3xl mt-1">{nextStep.title}</h2>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`/process/${prevStep.slug}`}
            className="group text-xs uppercase tracking-[0.2em] px-6 py-4 border border-[#292823] text-[#292823] hover:bg-[#292823] hover:text-[#F5F1E9] transition-colors"
          >
            <StaggeredHoverText text="Previous" />
          </Link>
          <Link
            href={`/process/${nextStep.slug}`}
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] px-7 py-4 bg-[#292823] text-[#F5F1E9] hover:bg-[#3f3d36] transition-colors"
          >
            <StaggeredHoverText text="Explore Next Phase" /> <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
