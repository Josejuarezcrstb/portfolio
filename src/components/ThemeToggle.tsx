"use client";

import React, { useSyncExternalStore } from "react";
import { ToggleButton, useTheme } from "@once-ui-system/core";

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function readTheme() {
  return document.documentElement.getAttribute("data-theme") || "light";
}

export const ThemeToggle: React.FC = () => {
  const { setTheme } = useTheme();
  const currentTheme = useSyncExternalStore(subscribeToTheme, readTheme, () => "light");

  const icon = currentTheme === "dark" ? "light" : "dark";
  const nextTheme = currentTheme === "light" ? "dark" : "light";

  return (
    <ToggleButton
      prefixIcon={icon}
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} mode`}
    />
  );
};
