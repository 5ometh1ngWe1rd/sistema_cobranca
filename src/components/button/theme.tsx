"use client";

import IconButton from "@/ui/icon-button/icon-button";
import cn from "@/lib/tailwind/cn";

import { useCallback, useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/ui/icon";

enum ThemeType {
  DARK = "dark",
  BRIGHT = "light",
}

const ALL_THEMES = [ThemeType.BRIGHT, ThemeType.DARK];
const DARK_MEDIA_PREFERENCE = "(prefers-color-scheme: dark)";
const DATA_THEME_KEY = "data-theme";

export function Theme({ className }: { className?: string }) {
  const [theme, setTheme] = useState<ThemeType>(ThemeType.BRIGHT);

  const setThemeData = useCallback((theme: ThemeType) => {
    document.documentElement.setAttribute(DATA_THEME_KEY, theme);
    localStorage.setItem(DATA_THEME_KEY, theme);
    setTheme(theme);
  }, []);

  const getSavedTheme = useCallback(() => {
    const savedTheme = localStorage.getItem(DATA_THEME_KEY);

    if (!savedTheme || !ALL_THEMES.includes(savedTheme as ThemeType)) return null;
    return savedTheme as ThemeType;
  }, []);

  useEffect(() => {
    const savedTheme = getSavedTheme();
    const systemTheme = window.matchMedia(DARK_MEDIA_PREFERENCE).matches ? ThemeType.DARK : ThemeType.BRIGHT;

    if (savedTheme) return setThemeData(savedTheme);
    setThemeData(systemTheme);
  }, [getSavedTheme, setThemeData]);

  const toggleTheme = useCallback(() => {
    const newTheme = theme === ThemeType.BRIGHT ? ThemeType.DARK : ThemeType.BRIGHT;
    setThemeData(newTheme);
  }, [theme, setThemeData]);

  return (
    <IconButton
      variant="ghost"
      aria-label="Theme"
      onClick={toggleTheme}
      className={cn(["aspect-square items-center bg-background", className])}
    >
      <SunIcon className={cn([theme !== ThemeType.DARK && "hidden"])} />
      <MoonIcon className={cn([theme !== ThemeType.BRIGHT && "hidden"])} />
    </IconButton>
  );
}
