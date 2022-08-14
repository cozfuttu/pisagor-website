import globalTheme from "./config";
import darkTheme from "./dark";
import lightTheme from "./light";
import {
  Breakpoints,
  FontSizes,
  Gradients,
  MediaQueries,
  ThemedColors,
} from "./types";

export interface PisagorTheme {
  colors: ThemedColors;
  gradients: Gradients;
  breakpoints: Breakpoints;
  mediaQueries: MediaQueries;
  fontSizes: FontSizes;
}

export const darkThemeConfig: PisagorTheme = {
  colors: darkTheme,
  ...globalTheme,
};

export const lightThemeConfig: PisagorTheme = {
  colors: lightTheme,
  ...globalTheme,
};

export { default as lightTheme } from "./light";
export { default as darkTheme } from "./dark";
