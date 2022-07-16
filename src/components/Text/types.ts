import { SpaceProps } from "styled-system";

export type TextVariants = "s" | "m" | "l" | "xl";

export interface TextProps extends SpaceProps {
  color?: string;
  fontSize?: number;
  variant?: TextVariants;
}
