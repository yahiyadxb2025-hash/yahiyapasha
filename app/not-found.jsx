import Link from "next/link";
import { OrnamentDivider } from "@/components/ui/Ornaments";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-shrine px-6 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,rgba(201,162,39,0.14),transparent)]" />
      <div className="relative z-10">
        <p className="font-display text-7xl text-gold-gradient sm:text-8xl">404</p>
        <OrnamentDivider className="mt-6" />
        <h1 className="heading-display mt-6 text-2xl text-ivory sm:text-3xl">
          This page could not be found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ivory/70">
          The page you seek may have been moved, or is still being prepared.
        </p>
        <Link href="/" className="btn-gold mt-8">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
