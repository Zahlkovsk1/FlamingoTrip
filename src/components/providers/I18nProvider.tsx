"use client";

import React, { createContext, useContext } from "react";
import type { Locale } from "@/i18n/getDictionary";

// We import the type of the dictionary from the JSON structure
import enDict from "@/i18n/dictionaries/en.json";
export type Dictionary = typeof enDict;

interface I18nContextType {
  lang: Locale;
  dict: Dictionary;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({
  children,
  lang,
  dict,
}: {
  children: React.ReactNode;
  lang: Locale;
  dict: Dictionary;
}) {
  return (
    <I18nContext.Provider value={{ lang, dict }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
