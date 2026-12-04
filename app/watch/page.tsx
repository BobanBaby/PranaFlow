import type { Metadata } from "next";
import { COURSE } from "@/lib/course";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { CoursePlayer } from "./CoursePlayer";

export const metadata: Metadata = {
  title: `Watch ${COURSE.title}`,
  robots: { index: false, follow: false },
};

export default function WatchPage() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <SiteHeader />
      <CoursePlayer />
      <SiteFooter />
    </div>
  );
}
