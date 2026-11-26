import {
  Cormorant_Garamond,
  Great_Vibes,
  Libre_Baskerville,
  Noto_Serif_Telugu,
} from "next/font/google";

export const fontScript = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

export const fontDisplay = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

export const fontBody = Libre_Baskerville({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-libre",
  display: "swap",
});

export const fontTelugu = Noto_Serif_Telugu({
  weight: ["400", "500", "600", "700"],
  subsets: ["telugu"],
  variable: "--font-noto-telugu",
  display: "swap",
});

export const fontVariableClassName = [
  fontScript.variable,
  fontDisplay.variable,
  fontBody.variable,
  fontTelugu.variable,
].join(" ");
