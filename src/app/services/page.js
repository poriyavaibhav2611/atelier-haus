import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SERVICES, PROCESS_STEPS } from "@/data/siteData";

export const metadata = {
  title: "Services",
  description:
    "Interior architecture, full-service furnishing, and design advisory by ATELIER HAUS.",
};

export default function ServicesPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto">
      <div className="max-w-3xl mb-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-4">
            Services
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08]">
            Comprehensive design, from architectural shell to final styling.
          </h1>
        </Reveal>
      </div>

      <div className="divide-y divide-[#DED8CD] border-t border-b border-[#DED8CD] mb-24">
        {SERVICES.map((service, idx) => (
          <Reveal key={service.number} delay={idx * 0.08}>
            <div className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-2">
                <span className="text-xs tracking-[0.2em] text-[#B6A28A]">
                  {service.number}
                </span>
              </div>
              <div className="lg:col-span-4">
                <h2 className="font-serif text-3xl">{service.title}</h2>
              </div>
              <div className="lg:col-span-6 space-y-6">
                <p className="text-base text-[#77736B] leading-relaxed">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#292823]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#829078] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mb-24">
        <Reveal className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-3">
            Methodology
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl">How We Collaborate</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.step} delay={idx * 0.07}>
              <div className="border-t border-[#DED8CD] pt-6 space-y-3">
                <span className="text-xs tracking-[0.2em] text-[#829078]">
                  {step.step}
                </span>
                <h3 className="font-serif text-2xl">{step.title}</h3>
                <p className="text-sm text-[#77736B] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="bg-[#EAE4D9] p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2 max-w-xl">
          <h3 className="font-serif text-3xl">Planning a residence?</h3>
          <p className="text-sm text-[#77736B]">
            Share your project scope and timeline to receive a tailored estimate.
          </p>
        </div>
        <Link
          href="/get-estimate"
          className="text-xs uppercase tracking-[0.2em] px-8 py-4 bg-[#292823] text-[#F5F1E9] hover:bg-[#3f3d36] transition-colors shrink-0"
        >
          Get Estimate
        </Link>
      </div>
    </div>
  );
}
