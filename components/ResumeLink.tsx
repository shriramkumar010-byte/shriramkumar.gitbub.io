"use client";

import type { ReactNode } from "react";
import { me } from "@/lib/data";

/** File name with the visitor's date, e.g. Shriram_Kumar_Resume_12-12-2026.pdf */
export function resumeFileName(date = new Date()) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `Shriram_Kumar_Resume_${pad(date.getDate())}-${pad(date.getMonth() + 1)}-${date.getFullYear()}.pdf`;
}

/** Resume download link. The saved file is named with the date of the click. */
export default function ResumeLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href={me.resume}
      download="Shriram_Kumar_Resume.pdf"
      className={className}
      onClick={(e) => {
        e.currentTarget.download = resumeFileName();
      }}
    >
      {children}
    </a>
  );
}
