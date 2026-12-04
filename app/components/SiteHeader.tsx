import Link from "next/link";
import { COURSE } from "@/lib/course";
import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-stone-900">
          <Logo size={34} />
          <span className="text-base font-semibold tracking-tight">{COURSE.brandName}</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="/#curriculum"
            className="hidden text-stone-600 transition hover:text-stone-900 sm:inline"
          >
            What&apos;s Inside
          </Link>
          <Link
            href="/#faq"
            className="hidden text-stone-600 transition hover:text-stone-900 sm:inline"
          >
            FAQ
          </Link>
          <Link
            href="/login"
            className="font-medium text-stone-700 transition hover:text-emerald-800"
          >
            My Courses
          </Link>
          <Link
            href="/checkout"
            className="rounded-full bg-emerald-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-900"
          >
            Enroll · ₹{COURSE.priceInr}
          </Link>
        </nav>
      </div>
    </header>
  );
}
