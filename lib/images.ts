/**
 * Images are imported rather than served from public/, so Next gives them hashed
 * URLs that can be cached for a year. Each comes in two widths for srcset.
 */
import type { StaticImageData } from "next/image";
import portraitSm from "@/assets/portrait-260.webp";
import portraitLg from "@/assets/portrait-426.webp";
import portraitFullSm from "@/assets/portrait-full-480.webp";
import portraitFullLg from "@/assets/portrait-full-960.webp";
import nextudySm from "@/assets/project-nextudy-640.webp";
import nextudyLg from "@/assets/project-nextudy-1200.webp";
import converterSm from "@/assets/project-converter-640.webp";
import converterLg from "@/assets/project-converter-1200.webp";

function responsive(small: StaticImageData, large: StaticImageData) {
  return {
    src: large.src,
    srcSet: `${small.src} ${small.width}w, ${large.src} ${large.width}w`,
    width: large.width,
    height: large.height,
  };
}

export type ResponsiveImage = ReturnType<typeof responsive>;

export const portrait = responsive(portraitSm, portraitLg);
export const portraitFull = responsive(portraitFullSm, portraitFullLg);
export const nextudyShot = responsive(nextudySm, nextudyLg);
export const converterShot = responsive(converterSm, converterLg);
