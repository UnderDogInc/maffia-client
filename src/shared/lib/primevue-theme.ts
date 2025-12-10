import Aura from "@primeuix/themes/aura";
import { definePreset, palette } from "@primeuix/themes";

const customPrimary = palette("#A571EC");
const customSecondary = palette("#FFC100");

const CustomAuraPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: customPrimary[50],
      100: customPrimary[100],
      200: customPrimary[200],
      300: customPrimary[300],
      400: customPrimary[400],
      500: customPrimary[500],
      600: customPrimary[600],
      700: customPrimary[700],
      800: customPrimary[800],
      900: customPrimary[900],
      950: customPrimary[950],
    },
    secondary: {
      50: customSecondary[50],
      100: customSecondary[100],
      200: customSecondary[200],
      300: customSecondary[300],
      400: customSecondary[400],
      500: customSecondary[500],
      600: customSecondary[600],
      700: customSecondary[700],
      800: customSecondary[800],
      900: customSecondary[900],
      950: customSecondary[950],
    },
  },
});

export default CustomAuraPreset;
