"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Reveal } from "@/components/Reveal";

export default function ContactPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    router.push("/thank-you");
  };

  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10 lg:px-14 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
        <div className="lg:col-span-5 space-y-8">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-4">
              Contact
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08]">
              Let&apos;s discuss your home.
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-base text-[#77736B] leading-relaxed">
              Whether you are planning a full-scale architectural renovation or
              furnishing a new residence, we welcome your inquiry.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="border-t border-[#DED8CD] pt-8 space-y-6 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-1">
                  Studio Address
                </p>
                <p>412 Mercer Street, Suite 4B, New York, NY 10013</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-1">
                  Direct Email
                </p>
                <a
                  href="mailto:studio@atelierhaus.com"
                  className="hover:text-[#77736B] transition-colors"
                >
                  studio@atelierhaus.com
                </a>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-1">
                  Telephone
                </p>
                <p>+1 (212) 555-0194</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="bg-[#FFFFFF] border border-[#DED8CD] p-8 sm:p-12 space-y-7"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Claire Montgomery"
                    className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="claire@example.com"
                    className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
                  Project Location
                </label>
                <input
                  type="text"
                  placeholder="New York, NY"
                  className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#77736B] mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your space, timeline, and vision..."
                  className="w-full border-b border-[#DED8CD] bg-transparent py-2.5 text-sm focus:outline-none focus:border-[#292823] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto text-xs uppercase tracking-[0.2em] px-8 py-4 bg-[#292823] text-[#F5F1E9] hover:bg-[#3f3d36] transition-colors disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
