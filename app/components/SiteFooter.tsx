import Link from "next/link";
import { COURSE } from "@/lib/course";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <Logo size={28} />
          <div>
            <p className="font-medium text-stone-800">{COURSE.brandName}</p>
            <p className="mt-0.5 text-xs">Guided online yoga for calm, mindful living.</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-xs">
          <Link href="/" className="hover:text-stone-800">
            Course
          </Link>
          <Link href="/checkout" className="hover:text-stone-800">
            Enroll
          </Link>
          <Link href="/login" className="hover:text-stone-800">
            My Courses
          </Link>
          <span>© {new Date().getFullYear()} {COURSE.brandName}</span>
        </div>
      </div>
    </footer>
  );
}
