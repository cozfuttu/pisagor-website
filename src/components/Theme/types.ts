export type LightOrDark = "light" | "dark";

export interface GlobalColors {
  primaryColor: string;
  secondaryColor: string;
  text: string;
  bodyBackgroundColor: string;
}

export interface ThemedColors extends GlobalColors {
  id: LightOrDark;
  primaryButton: string;
  secondaryButton: string;
}

export interface Breakpoints {
  s: number;
  m: number;
  l: number;
  xl: number;
}

export interface MediaQueries {
  s: string;
  m: string;
  l: string;
  xl: string;
}

export interface FontSizes {
  s: number;
  m: number;
  l: number;
  xl: number;
}
