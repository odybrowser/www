"use client";

import { useEffect, useState } from "react";
import { daysLeft } from "@/lib/site";

/** The build's count, corrected to the visitor's date once the page loads. */
export function Days({ built }: { built: number }) {
  const [days, setDays] = useState(built);
  useEffect(() => setDays(daysLeft()), []);
  return days;
}
