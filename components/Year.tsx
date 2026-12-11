"use client";

import { useEffect, useState } from "react";

/** Starts from the year the site was built, then uses the visitor's clock, so it moves on by itself every January. */
export default function Year({ built }: { built: number }) {
  const [year, setYear] = useState(built);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
