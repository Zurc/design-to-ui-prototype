import type { Config } from "tailwindcss";
import * as tokens from "./src/tokens/tokens.js";
import { ACTIVE_PARTNER } from "./src/config/theme";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT:
            ACTIVE_PARTNER === "PartnerA"
              ? tokens.ColorPrimaryPartnerA
              : tokens.ColorPrimaryPartnerB,
          foreground:
            ACTIVE_PARTNER === "PartnerA"
              ? tokens.ColorPrimaryForegroundPartnerA
              : tokens.ColorPrimaryForegroundPartnerB,
        },
        secondary: {
          DEFAULT:
            ACTIVE_PARTNER === "PartnerA"
              ? tokens.ColorSecondaryPartnerA
              : tokens.ColorSecondaryPartnerB,
          foreground:
            ACTIVE_PARTNER === "PartnerA"
              ? tokens.ColorSecondaryForegroundPartnerA
              : tokens.ColorSecondaryForegroundPartnerB,
        },
        accent: {
          DEFAULT:
            ACTIVE_PARTNER === "PartnerA"
              ? tokens.ColorAccentPartnerA
              : tokens.ColorAccentPartnerB,
          foreground:
            ACTIVE_PARTNER === "PartnerA"
              ? tokens.ColorAccentForegroundPartnerA
              : tokens.ColorAccentForegroundPartnerB,
        },
        border:
          ACTIVE_PARTNER === "PartnerA"
            ? tokens.ColorBorderPartnerA
            : tokens.ColorBorderPartnerB,
        input:
          ACTIVE_PARTNER === "PartnerA"
            ? tokens.ColorInputPartnerA
            : tokens.ColorInputPartnerB,
        ring:
          ACTIVE_PARTNER === "PartnerA"
            ? tokens.ColorRingPartnerA
            : tokens.ColorRingPartnerB,
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
