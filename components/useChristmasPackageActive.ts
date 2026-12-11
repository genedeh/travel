"use client";

import { useEffect, useState } from "react";
import { CHRISTMAS_PACKAGE_END_AT } from "./christmas-package";

export function useChristmasPackageActive() {
  const [isActive, setIsActive] = useState(
    () => Date.now() < CHRISTMAS_PACKAGE_END_AT,
  );

  useEffect(() => {
    const timeUntilEnd = CHRISTMAS_PACKAGE_END_AT - Date.now();

    if (timeUntilEnd <= 0) return;

    const timeoutId = window.setTimeout(() => setIsActive(false), timeUntilEnd);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return isActive;
}
