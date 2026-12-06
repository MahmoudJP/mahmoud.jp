import type { Metadata } from "next";
import { PremiumVectorGallery } from "./premium-vector-gallery";

export const metadata: Metadata = {
  title: "Personal background directions | Mahmoud Adel",
  robots: { index: false, follow: false },
};

export default function BackgroundLabPage() {
  return (
    <main className="background-lab background-lab--vector min-h-screen px-5 py-14 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-200/70">mahmoud.jp / premium cloud identity — round 04</p>
        <h1 className="mt-4 max-w-5xl text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">6 أفكار SVG مكتملة، مش مجرد أشكال.</h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">كل اتجاه له معنى وتفاصيل خاصة بمسارك. المعاينة الكبيرة تعرض الرسم وحده بجانب شكله الحقيقي على الموقع.</p>
        <div className="mt-12"><PremiumVectorGallery/></div>
      </div>
    </main>
  );
}
