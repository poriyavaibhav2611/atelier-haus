import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10 max-w-3xl mx-auto">
      <Reveal>
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] mb-4">
          Legal
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl mb-10">Privacy Policy</h1>
      </Reveal>
      <div className="space-y-6 text-sm text-[#77736B] leading-relaxed">
        <p>
          ATELIER HAUS respects your privacy. Information submitted through our
          contact or estimate request forms—such as your name, email address,
          and project details—is used solely to respond to your inquiry and
          discuss potential design services.
        </p>
        <p>
          We do not sell, rent, or trade your personal information with third
          parties. For questions regarding your data, please contact us at{" "}
          <a
            href="mailto:studio@atelierhaus.com"
            className="text-[#292823] underline underline-offset-4"
          >
            studio@atelierhaus.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
