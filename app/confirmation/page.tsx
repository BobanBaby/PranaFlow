import Link from "next/link";
import { COURSE } from "@/lib/course";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string; email?: string }>;
}) {
  const params = await searchParams;
  const buyerName = params.name || "Friend";
  const buyerEmail = params.email || "your registered email";

  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-2xl flex-1 items-center px-4 py-14 sm:px-6">
        <div className="w-full rounded-2xl border border-stone-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl text-emerald-800">
            ✓
          </div>
          <h1 className="mt-4 text-2xl font-semibold text-stone-900 sm:text-3xl">
            You&apos;re enrolled, {buyerName}!
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Your access to <strong className="text-stone-900">{COURSE.title}</strong> is now active
            for the next <strong className="text-stone-900">{COURSE.accessDays} days</strong>. A
            confirmation with access instructions has been prepared for{" "}
            <span className="font-medium text-stone-800">{buyerEmail}</span>.
          </p>

          <div className="mt-6 rounded-xl bg-stone-50 p-4 text-left text-xs text-stone-600">
            <p className="font-semibold text-stone-800">How to return anytime:</p>
            <p className="mt-1">
              Visit <strong>My Courses</strong> in the top menu and sign in with{" "}
              <span className="font-medium text-stone-800">{buyerEmail}</span> to replay the
              session whenever you like.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/watch"
              className="rounded-full bg-emerald-800 px-7 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
            >
              Start Watching Now
            </Link>
            <Link
              href="/"
              className="rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
