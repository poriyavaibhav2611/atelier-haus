"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Reveal } from "@/components/Reveal";

export default function GetEstimatePage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    router.push("/thank-you");
  };

  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10 lg:px-14 max-w-[1000px] mx-auto">
      <div className="mb-14">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-4">
            Project Inquiry
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08]">
            Request an Estimate
          </h1>
          <p className="text-base text-[#77736B] mt-4 max-w-xl leading-relaxed">
            Share a few details about your residence and scope. Our studio
            reviews every inquiry personally and responds within two business
            days.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <form
          onSubmit={handleSubmit}
          className="bg-[#FFFFFF] border border-[#DED8CD] p-8 sm:p-12 space-y-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Your name"
                className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
                Service Scope
              </label>
              <select className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823]">
                <option value="interior-architecture">Interior Architecture</option>
                <option value="full-furnishing">Full-Service Furnishing</option>
                <option value="design-advisory">Design Advisory</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
                Estimated Area (sq ft)
              </label>
              <input
                type="text"
                placeholder="e.g. 2,800 sq ft"
                className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
                Target Timeline
              </label>
              <select className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823]">
                <option value="immediate">Immediate (1–3 months)</option>
                <option value="quarter">3–6 months</option>
                <option value="planning">6+ months / Planning</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
                Location
              </label>
              <input
                type="text"
                required
                placeholder="City, State"
                className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
              Project Notes
            </label>
            <textarea
              rows={4}
              required
              placeholder="Describe your architectural goals, rooms included, and any inspiration..."
              className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823] resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="text-xs uppercase tracking-[0.2em] px-8 py-4 bg-[#292823] text-[#F5F1E9] hover:bg-[#3f3d36] transition-colors disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Request"}
          </button>
        </form>
      </Reveal>
    </div>
  );
}
