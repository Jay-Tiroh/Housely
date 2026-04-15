// ============================================================
//  DESIGN TOKENS — Colors & Typography
//  Source: Color.png + Typography.png
//  Font: Inter (install via expo-font or @expo-google-fonts/inter)
// ============================================================

// ------------------------------------------------------------
// COLORS
// ------------------------------------------------------------

export const Colors = {
  // Base
  black: "#000000",
  white: "#FFFFFF",
  dark: "#0B1327",

  // Gray
  gray: {
    25: "#FCFCFC",
    50: "#F9FAFB",
    100: "#F2F4F7",
    200: "#EAECF0",
    300: "#D0D5DD",
    400: "#98A2B3",
    500: "#667085",
    600: "#475467",
    700: "#344054",
    800: "#1D2939",
    900: "#101828",
  },

  // Primary (Purple)
  primary: {
    25: "#FCFAFF",
    50: "#F9F5FF",
    100: "#F4EBFF",
    200: "#E9D7FE",
    300: "#D6BBFB",
    400: "#B692F6",
    500: "#9E77ED",
    600: "#7F56D9",
    700: "#6941C6",
    800: "#53389E",
    900: "#42307D",
  },

  // Error (Red)
  error: {
    25: "#FFFBFA",
    50: "#FEF3F2",
    100: "#FEE4E2",
    200: "#FECDCA",
    300: "#FDA29B",
    400: "#F97066",
    500: "#F04438",
    600: "#D92D20",
    700: "#B42318",
    800: "#912018",
    900: "#7A271A",
  },

  // Success (Green)
  success: {
    25: "#F6FEF9",
    50: "#ECFDF3",
    100: "#D1FADF",
    200: "#A6F4C5",
    300: "#6CE9A6",
    400: "#32D583",
    500: "#12B76A",
    600: "#039855",
    700: "#027A48",
    800: "#05603A",
    900: "#054F31",
  },

  // Warning (Yellow/Orange)
  warning: {
    25: "#FFFCF5",
    50: "#FFFAEB",
    100: "#FEF0C7",
    200: "#FEDF89",
    300: "#FEC84B",
    400: "#FDB022",
    500: "#F79009",
    600: "#DC6803",
    700: "#B54708",
    800: "#93370D",
    900: "#7A2E0E",
  },

  // Secondary — Gray Neutral
  grayNeutral: {
    25: "#FCFCFD",
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D2D6DB",
    400: "#9DA4AE",
    500: "#6C737F",
    600: "#4D5761",
    700: "#384250",
    800: "#1F2A37",
    900: "#111927",
  },

  // Secondary — Gray Blue
  grayBlue: {
    25: "#FCFCFD",
    50: "#F8F9FC",
    100: "#EAECF5",
    200: "#D5D9EB",
    300: "#B3B8DB",
    400: "#717BBC",
    500: "#4E5BA6",
    600: "#3E4784",
    700: "#363F72",
    800: "#293056",
    900: "#101323",
  },

  // Secondary — Gray Cool
  grayCool: {
    25: "#FCFCFD",
    50: "#F9F9FB",
    100: "#EFF1F5",
    200: "#DCDFEA",
    300: "#B9C0D4",
    400: "#7D89B0",
    500: "#5D6B98",
    600: "#4A5578",
    700: "#404968",
    800: "#30374F",
    900: "#111322",
  },

  // Secondary — Gray Modern
  grayModern: {
    25: "#FCFCFD",
    50: "#F8FAFC",
    100: "#EEF2F6",
    200: "#E3E8EF",
    300: "#CDD5DF",
    400: "#9AA4B2",
    500: "#697586",
    600: "#4B5565",
    700: "#364152",
    800: "#202939",
    900: "#121926",
  },

  // Secondary — Gray True
  grayTrue: {
    25: "#FCFCFD",
    50: "#FAFAFA",
    100: "#F5F5F5",
    200: "#E5E5E5",
    300: "#D6D6D6",
    400: "#A3A3A3",
    500: "#737373",
    600: "#525252",
    700: "#424242",
    800: "#292929",
    900: "#141414",
  },

  // Secondary — Gray Warm
  grayWarm: {
    25: "#FCFCFD",
    50: "#FAFAF9",
    100: "#F5F5F4",
    200: "#E7E5E4",
    300: "#D7D3D0",
    400: "#A9A29D",
    500: "#79716B",
    600: "#57534E",
    700: "#44403C",
    800: "#292524",
    900: "#1C1917",
  },
} as const;

// ------------------------------------------------------------
// TYPOGRAPHY
// ------------------------------------------------------------

export const FontFamily = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semiBold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
} as const;

export const FontSize = {
  display1: 72,
  display2: 60,
  h1: 44,
  h2: 36,
  h3: 28,
  h4: 24,
  h5: 20,
  p1: 18,
  p2: 16,
  p3: 14,
  p4: 12,
  label1: 18,
  label2: 16,
  label3: 14,
  label4: 12,
  label5: 10,
} as const;

export const LineHeight = {
  display1: 90,
  display2: 72,
  h1: 54,
  h2: 44,
  h3: 38,
  h4: 32,
  h5: 30,
  p1: 28,
  p2: 24,
  p3: 20,
  p4: 18,
  label1: 28,
  label2: 24,
  label3: 20,
  label4: 18,
  label5: 16,
} as const;

export const FontWeight = {
  regular: "400",
  medium: "500",
  semiBold: "600",
  bold: "700",
} as const;

// ------------------------------------------------------------
// READY-MADE TEXT STYLE HELPERS
// Usage: <Text style={TextStyles.h1Bold}>Hello</Text>
// ------------------------------------------------------------

type TextStyle = {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
};

function style(
  family: keyof typeof FontFamily,
  size: keyof typeof FontSize,
): TextStyle {
  return {
    fontFamily: FontFamily[family],
    fontSize: FontSize[size],
    lineHeight: LineHeight[size],
  };
}

export const TextStyles = {
  // Display 1
  display1Regular: style("regular", "display1"),
  display1Medium: style("medium", "display1"),
  display1SemiBold: style("semiBold", "display1"),
  display1Bold: style("bold", "display1"),

  // Display 2
  display2Regular: style("regular", "display2"),
  display2Medium: style("medium", "display2"),
  display2SemiBold: style("semiBold", "display2"),
  display2Bold: style("bold", "display2"),

  // Headings
  h1Regular: style("regular", "h1"),
  h1Medium: style("medium", "h1"),
  h1SemiBold: style("semiBold", "h1"),
  h1Bold: style("bold", "h1"),

  h2Regular: style("regular", "h2"),
  h2Medium: style("medium", "h2"),
  h2SemiBold: style("semiBold", "h2"),
  h2Bold: style("bold", "h2"),

  h3Regular: style("regular", "h3"),
  h3Medium: style("medium", "h3"),
  h3SemiBold: style("semiBold", "h3"),
  h3Bold: style("bold", "h3"),

  h4Regular: style("regular", "h4"),
  h4Medium: style("medium", "h4"),
  h4SemiBold: style("semiBold", "h4"),
  h4Bold: style("bold", "h4"),

  h5Regular: style("regular", "h5"),
  h5Medium: style("medium", "h5"),
  h5SemiBold: style("semiBold", "h5"),
  h5Bold: style("bold", "h5"),

  // Paragraphs
  p1Regular: style("regular", "p1"),
  p1Medium: style("medium", "p1"),
  p1SemiBold: style("semiBold", "p1"),
  p1Bold: style("bold", "p1"),

  p2Regular: style("regular", "p2"),
  p2Medium: style("medium", "p2"),
  p2SemiBold: style("semiBold", "p2"),
  p2Bold: style("bold", "p2"),

  p3Regular: style("regular", "p3"),
  p3Medium: style("medium", "p3"),
  p3SemiBold: style("semiBold", "p3"),
  p3Bold: style("bold", "p3"),

  p4Regular: style("regular", "p4"),
  p4Medium: style("medium", "p4"),
  p4SemiBold: style("semiBold", "p4"),
  p4Bold: style("bold", "p4"),

  // Labels
  label1Regular: style("regular", "label1"),
  label1Medium: style("medium", "label1"),
  label1SemiBold: style("semiBold", "label1"),
  label1Bold: style("bold", "label1"),

  label2Regular: style("regular", "label2"),
  label2Medium: style("medium", "label2"),
  label2SemiBold: style("semiBold", "label2"),
  label2Bold: style("bold", "label2"),

  label3Regular: style("regular", "label3"),
  label3Medium: style("medium", "label3"),
  label3SemiBold: style("semiBold", "label3"),
  label3Bold: style("bold", "label3"),

  label4Regular: style("regular", "label4"),
  label4Medium: style("medium", "label4"),
  label4SemiBold: style("semiBold", "label4"),
  label4Bold: style("bold", "label4"),

  label5Regular: style("regular", "label5"),
  label5Medium: style("medium", "label5"),
  label5SemiBold: style("semiBold", "label5"),
  label5Bold: style("bold", "label5"),
} as const;
