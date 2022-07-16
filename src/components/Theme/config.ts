import { Breakpoints, FontSizes, MediaQueries } from "./types";

export const breakpoints: Breakpoints = {
  s: 30, // 30rem = 480px
  m: 48, // 48rem = 768px
  l: 64, // 64rem = 1024px
  xl: 75, // 75rem = 1200px
};

export const mediaQueries: MediaQueries = {
  s: `@media (max-width: ${breakpoints.s}rem)`,
  m: `@media (max-width: ${breakpoints.m}rem)`,
  l: `@media (max-width: ${breakpoints.l}rem)`,
  xl: `@media (max-width: ${breakpoints.xl}rem)`,
};

export const fontSizes: FontSizes = {
  s: 1.6,
  m: 2.4,
  l: 3.2,
  xl: 6.4,
};

const globalTheme = {
  breakpoints,
  mediaQueries,
  fontSizes,
};

export default globalTheme;
