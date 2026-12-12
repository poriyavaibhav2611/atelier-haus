import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Thank You",
};

export default function ThankYouPage() {
  return (
    <div className="pt-40 pb-32 px-6 md:px-10 max-w-2xl mx-auto text-center">
      <Reveal>
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#829078] mb-4">
          Inquiry Received
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl leading-[1.1] mb-6">
          Thank you for reaching out.
        </h1>
        <p className="text-base text-[#77736B] leading-relaxed mb-10">
          We have received your project details. A member of our studio will
          review your note and follow up within two business days.
        </p>
        <Link
          href="/"
          className="inline-block text-xs uppercase tracking-[0.2em] px-8 py-4 bg-[#292823] text-[#F5F1E9] hover:bg-[#3f3d36] transition-colors"
        >
          Return Home
        </Link>
      </Reveal>
    </div>
  );
}
