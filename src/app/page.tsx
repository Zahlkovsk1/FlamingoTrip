"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    // Basic detection logic (defaults to ru)
    let initialLang = "ru";
    if (navigator.language.startsWith("uz")) {
      initialLang = "uz";
    } else if (navigator.language.startsWith("en")) {
      initialLang = "en";
    }
    
    // In our case we can just redirect to the default (Russian)
    // or respect the browser language.
    router.replace(`/${initialLang}`);
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f3ec]">
      <div className="h-5 w-5 animate-pulse rounded-full bg-black/20"></div>
    </div>
  );
}
