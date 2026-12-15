import React from "react";
import { TrackId } from "@/types/docs";

interface IconProps {
  className?: string;
  size?: number;
}

/** Official Laravel logomark path from laravel/art */
export function LaravelIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="190 160 1530 1570"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M791.5 1714L215 1381.5c-8.5-5.5-15-8.5-15-19.5V357.5c0-8.158 5-13.5 9.5-16L502 173c9.5-5.5 17.5-5.5 26.5 0L819 340c11.5 6.5 12 15 12 22.5v622L1073.5 845V527c0-11 5-17.5 17-24.5L1380 336c7-4 12.5-4 19.5 0l295 170c9.5 5.5 10.5 12 10.5 21.5V858c0 10.5-2.5 16-13 22.5l-278.5 160v317c0 12.5-3 17.5-14 24L821 1714c-11 6-18.5 6-29.5 0zm-9-61.5v-279l-276-156c-9-5.5-15.5-9.5-15.5-23V543L248 403.5V1345zm583-307.5v-277L831 1373.5v279zm-25.528-318.167L1098 886.5 565 1194l241 137zM782.5 1012V403L540 543v609zm583-28V708l-243-140v277zm291-139V568l-243 140v276zm-267-179.5l242-139.5-242-139.5L1147 526zM757.635 361.004L515 221.5 273 361l242 140z" />
    </svg>
  );
}

/** Official WordPress W emblem SVG */
export function WordPressIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-8.94 10c0-1.307.283-2.548.786-3.67l4.33 11.862C5.158 18.725 3.06 15.614 3.06 12zm8.94 8.94c-.878 0-1.725-.129-2.527-.364l2.683-7.795 2.75 7.535c.018.044.04.084.064.122-.927.325-1.926.502-2.97.502zm1.23-13.128c.539-.028 1.024-.085 1.024-.085.482-.057.425-.765-.057-.737 0 0-1.448.114-2.383.114-.879 0-2.355-.114-2.355-.114-.482-.028-.539.709-.057.737 0 0 .456.057.938.085l1.392 3.816-1.956 5.864-3.253-9.68c.539-.028 1.024-.085 1.024-.085.482-.057.425-.765-.057-.737 0 0-1.448.114-2.383.114-.168 0-.366-.004-.575-.011C6.122 4.651 8.867 3.06 12 3.06c2.333 0 4.458.894 6.053 2.355-.039-.002-.076-.007-.116-.007-.879 0-1.503.765-1.503 1.588 0 .737.425 1.361.879 2.098.34.596.737 1.361.737 2.467 0 .765-.294 1.653-.68 2.89l-.892 2.98-3.248-9.619zm5.062 11.156l2.73-7.893c.51-1.275.68-2.295.68-3.204 0-.329-.021-.634-.061-.921.825 1.383 1.299 2.999 1.299 4.728 0 3.027-1.497 5.702-3.788 7.33-.295-.008-.578-.022-.86-.04z" />
    </svg>
  );
}

/** Official Figma geometric mark (exact 38x57 proportions) */
export function FigmaIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 38 57"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Top-left: Orange */}
      <path
        d="M9.5 0H19V19H9.5A9.5 9.5 0 0 1 9.5 0Z"
        fill="#F24E1E"
      />
      {/* Top-right: Coral */}
      <path
        d="M19 0H28.5A9.5 9.5 0 0 1 28.5 19H19V0Z"
        fill="#FF7262"
      />
      {/* Middle-left: Purple */}
      <path
        d="M9.5 19H19V38H9.5A9.5 9.5 0 0 1 9.5 19Z"
        fill="#A259FF"
      />
      {/* Middle-right: Cyan full circle */}
      <circle cx="28.5" cy="28.5" r="9.5" fill="#1ABCFE" />
      {/* Bottom-left: Green drop */}
      <path
        d="M9.5 38H19V47.5A9.5 9.5 0 1 1 9.5 38Z"
        fill="#0ACF83"
      />
    </svg>
  );
}

/** Official Griyasoft hexagonal emblem for Web Absen */
export function WebAbsenIcon({ className = "", size = 24 }: IconProps) {
  return (
    <img
      src="/images/griyasoft-icon.png"
      alt="Griyasoft Web Absen"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`object-contain ${className}`}
    />
  );
}

export function TrackIcon({
  track,
  className = "",
  size = 24,
}: {
  track: TrackId;
  className?: string;
  size?: number;
}) {
  switch (track) {
    case "laravel":
      return <LaravelIcon className={className} size={size} />;
    case "wordpress":
      return <WordPressIcon className={className} size={size} />;
    case "figma":
      return <FigmaIcon className={className} size={size} />;
    case "web-absen":
      return <WebAbsenIcon className={className} size={size} />;
  }
}
