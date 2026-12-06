"use client";

import { analyticsPage } from "@/lib/analytics-policy";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const path = analyticsPage(pathname);
    const privacy = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (!path || privacy.globalPrivacyControl || navigator.doNotTrack === "1") return;

    const payload = JSON.stringify({
      path,
      referrer: document.referrer,
    });

    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon("/api/analytics/track", blob)) return;
    }

    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
