import { GlobalColors, ThemedColors } from "./types";

const globalDarkColors: GlobalColors = {
  primaryColor: "#3681AA",
  secondaryColor: "#4A3C94",
  text: "#fffc",
  bodyBackgroundColor: "#00001f",
};

const darkTheme: ThemedColors = {
  ...globalDarkColors,
  id: "dark",
  primaryButton: `linear-gradient(180deg, ${globalDarkColors.primaryColor} 0%, ${globalDarkColors.secondaryColor} 100%)`,
  secondaryButton: "",
};

export default darkTheme;
