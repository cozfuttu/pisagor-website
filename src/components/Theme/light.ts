import { GlobalColors, ThemedColors } from "./types";

const globalLightColors: GlobalColors = {
  primaryColor: "#3681AA",
  secondaryColor: "#4A3C94",
  text: "#000c",
  bodyBackgroundColor: "#fff",
};

const lightTheme: ThemedColors = {
  ...globalLightColors,
  id: "light",
  primaryButton: `linear-gradient(180deg, ${globalLightColors.primaryColor} 0%, ${globalLightColors.secondaryColor} 100%)`,
  secondaryButton: "",
};

export default lightTheme;
