"use client";

import type { ReactNode } from "react";
import { site } from "@/config/site";

function isSafeSameOriginPath(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

/**
 * Opens the resume in a new tab while also triggering a download with a
 * clean human-readable filename. Kept as a small client leaf so parent
 * components like Footer can stay Server Components.
 */
export function ResumeLink({
  href = site.resume.href,
  downloadName = site.resume.downloadName,
  className,
  ariaLabel,
  onAfterClick,
  children,
}: {
  href?: string;
  downloadName?: string;
  className?: string;
  ariaLabel?: string;
  onAfterClick?: () => void;
  children: ReactNode;
}) {
  const safeHref = isSafeSameOriginPath(href) ? href : site.resume.href;

  const handleClick = () => {
    onAfterClick?.();
    const link = document.createElement("a");
    link.href = safeHref;
    link.download = downloadName;
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
