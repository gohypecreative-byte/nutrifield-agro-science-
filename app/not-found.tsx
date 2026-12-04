import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="rounded-full bg-[#EEF5EA] px-4 py-1 text-xs font-bold text-[#1E7A43]">
        404
      </span>
      <h1 className="mt-4 font-heading text-4xl font-bold text-[#14532D]">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-[#4b5e51]">
        The page you are looking for may have moved. Return home or explore our Soil Lab and Crop Nutrition pages.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#F2B705] px-6 py-3 text-sm font-bold text-[#14532D]"
        >
          Go to Home
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-[#14532D] px-6 py-3 text-sm font-semibold text-[#14532D]"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
