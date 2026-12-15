"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_LOCALE, getDirection, getLocaleConfig, type Direction, type Locale, type LocaleConfig } from "./config";

type LocaleContextValue = {
  locale: Locale;
  dir: Direction;
  config: LocaleConfig;
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  dir: getDirection(DEFAULT_LOCALE),
  config: getLocaleConfig(DEFAULT_LOCALE),
});

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const config = getLocaleConfig(locale);
  return (
    <LocaleContext.Provider value={{ locale, dir: config.dir, config }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
