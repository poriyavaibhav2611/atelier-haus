import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10 max-w-3xl mx-auto">
      <Reveal>
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-4">
          Legal
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl mb-10">
          Terms &amp; Conditions
        </h1>
      </Reveal>
      <div className="space-y-6 text-sm text-[#77736B] leading-relaxed">
        <p>
          All architectural concepts, photography, and editorial content
          presented on this website are the intellectual property of ATELIER
          HAUS and may not be reproduced without prior written consent.
        </p>
        <p>
          Project estimates and timelines discussed through initial inquiries
          are preliminary and subject to formal architectural agreement.
        </p>
      </div>
    </div>
  );
}
