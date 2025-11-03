"use client";

import Script from "next/script";

export default function ClientScripts() {
  return (
    <>
      {/* Load your JS after the app is interactive */}
      <Script
        src="/final.js"
        strategy="afterInteractive"
        onLoad={() => console.log("✅ final.js loaded successfully")}
        onError={(e) => console.error("❌ Error loading final.js", e)}
      />
    </>
  );
}
