import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/ui/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/ui/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      transitionTimingFunction: {
        "smooth-out": "cubic-bezier(0.25, 1, 0.5, 1)",
      },
      keyframes: {
        "slide-in": {
          "0%": { transform: "translate(100%)" },
          "100%": { transform: "translate(0px)" },
        },
        "fade-drop-in": {
          "0%": { opacity: "0", transform: "translate(-50%, -60%)" },
          "100%": { opacity: "1", transform: "translate(-50%, -50%)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "slide-in": "slide-in 500ms cubic-bezier(0.25, 1, 0.5, 1)",
        "fade-drop-in": "fade-drop-in 500ms cubic-bezier(0.25, 1, 0.5, 1)",
        "fade-in": "fade-in 500ms cubic-bezier(0.25, 1, 0.5, 1)",
      },
      padding: { xxs: "0.313rem", xs: "0.438rem", sm: "0.938rem", md: "1.25rem", lg: "1.563rem" },
      margin: { xs: "0.438rem", sm: "0.938rem", md: "1.25rem", lg: "1.563rem" },
      fontSize: { xs: "1rem", sm: "1.125rem", md: "1.25rem", lg: "1.375rem", xl: "1.5rem", "2xl": "1.75rem" },
      borderRadius: {
        xxs: "0.438rem",
        xs: "0.625rem",
        sm: "0.938rem",
        md: "1.25rem",
        lg: "1.875rem",
      },
      gap: { xxs: "0.438rem", xs: "0.938rem", sm: "1.25rem", md: "1.563rem", lg: "1.875rem" },
      blur: { sm: "8px" },
      boxShadow: {
        dialog: "0px 0px 30px -15px rgba(0, 0,0, .4)",
      },

      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",

        primary: "rgb(var(--primary) / <alpha-value>)",
        "primary-foreground": "rgb(var(--primary-foreground) / <alpha-value>)",
        "primary-background": "rgb(var(--primary-background) / <alpha-value>)",

        secondary: "rgb(var(--secondary) / <alpha-value>)",
        "secondary-foreground": "rgb(var(--secondary-foreground) / <alpha-value>)",
        "secondary-background": "rgb(var(--secondary-background) / <alpha-value>)",

        light: "rgb(var(--light) / <alpha-value>)",
        "light-background": "rgb(var(--light-background) / <alpha-value>)",
        "light-foreground": "rgb(var(--light-foreground) / <alpha-value>)",

        neutral: "rgb(var(--neutral) / <alpha-value>)",
        "neutral-background": "rgb(var(--neutral-background) / <alpha-value>)",
        "neutral-foreground": "rgb(var(--neutral-foreground) / <alpha-value>)",

        info: "rgb(var(--info) / <alpha-value>)",
        "info-background": "rgb(var(--info-background) / <alpha-value>)",
        "info-foreground": "rgb(var(--info-foreground) / <alpha-value>)",

        dark: "rgb(var(--dark) / <alpha-value>)",
        "dark-foreground": "rgb(var(--dark-foreground) / <alpha-value>)",
        "dark-background": "rgb(var(--dark-background) / <alpha-value>)",

        danger: "rgb(var(--danger) / <alpha-value>)",
        "danger-background": "rgb(var(--danger-background) / <alpha-value>)",
        "danger-foreground": "rgb(var(--danger-foreground) / <alpha-value>)",

        warning: "rgb(var(--warning) / <alpha-value>)",
        "warning-background": "rgb(var(--warning-background) / <alpha-value>)",
        "warning-foreground": "rgb(var(--warning-foreground) / <alpha-value>)",

        success: "rgb(var(--success) / <alpha-value>)",
        "success-background": "rgb(var(--success-background) / <alpha-value>)",
        "success-foreground": "rgb(var(--success-foreground) / <alpha-value>)",

        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-muted": "rgb(var(--surface-muted) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        "muted-foreground": "rgb(var(--muted-foreground) / <alpha-value>)",

        sidebar: "rgb(var(--sidebar) / <alpha-value>)",
        "sidebar-foreground": "rgb(var(--sidebar-foreground) / <alpha-value>)",
        "sidebar-muted": "rgb(var(--sidebar-muted) / <alpha-value>)",
        "sidebar-border": "rgb(var(--sidebar-border) / <alpha-value>)",
        "sidebar-hover": "rgb(var(--sidebar-hover) / <alpha-value>)",
        "sidebar-active": "rgb(var(--sidebar-active) / <alpha-value>)",
        "sidebar-active-foreground": "rgb(var(--sidebar-active-foreground) / <alpha-value>)",
      },
    },
  },
  plugins: [],
} satisfies Config;
