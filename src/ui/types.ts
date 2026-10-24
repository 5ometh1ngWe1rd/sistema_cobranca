//TODO: Mover isto para um arquivo de constantes
export const colorByVariant = {
  primary: "bg-primary-background border-primary-foreground text-primary-foreground",
  secondary: "bg-secondary-background border-secondary-foreground text-secondary-foreground",
  success: "bg-success-background border-success-foreground text-success-foreground",
  warning: "bg-warning-background border-warning-foreground text-warning-foreground",
  danger: "bg-danger-background border-danger-foreground text-danger-foreground",
  info: "bg-info-background border-dark-foreground text-dark-foreground",
  light: "bg-light-background border-dark-foreground text-dark-foreground",
  dark: "bg-dark-background border-light-foreground text-light-foreground",
  ghost: "bg-transparent border-neutral-background text-foreground",
};

export const disabledColorByVariant = {
  primary: "!bg-primary-background !border-primary-foreground !text-primary-foreground opacity-60",
  secondary: "!bg-secondary-background !border-secondary-foreground !text-secondary-foreground opacity-60",
  success: "!bg-success-background !border-success-foreground !text-success-foreground opacity-60",
  warning: "!bg-warning-background !border-warning-foreground !text-warning-foreground opacity-60",
  danger: "!bg-danger-background !border-danger-foreground !text-danger-foreground opacity-60",
  info: "!bg-info-background !border-info-foreground !text-info-foreground opacity-60",
  light: "!bg-light-background !border-light-foreground !text-light-foreground opacity-60",
  dark: "!bg-dark-background !border-dark-foreground !text-dark-foreground opacity-60",
  ghost: "!bg-transparent !border-neutral-background !text-foreground opacity-60",
};

export const interactiveColorByVariant = {
  primary: "hover:bg-primary-background/85 active:bg-primary-background/70 ring-primary/60",
  secondary: "hover:bg-secondary-background/85 active:bg-secondary-background/70 ring-secondary/60",
  success: "hover:bg-success-background/85 active:bg-success-background/70 ring-success/60",
  warning: "hover:bg-warning-background/85 active:bg-warning-background/70 ring-warning/60",
  danger: "hover:bg-danger-background/85 active:bg-danger-background/70 ring-danger/60",
  info: "hover:bg-dark-background/30 active:bg-dark-background/70 ring-info/60",
  light: "hover:bg-light-background/85 active:bg-light-background/70 ring-light/60",
  dark: "hover:bg-dark-background/85 active:bg-dark-background/70 ring-dark/60",
  ghost: "hover:bg-foreground/15 active:bg-foreground/30 ring-foreground/60",
};

export type VariantColor =
  | keyof typeof colorByVariant
  | keyof typeof disabledColorByVariant
  | keyof typeof interactiveColorByVariant;

export const classBySize = {
  "icon-sm": "size-7 [&>*]:size-5",
  "icon-md": "size-8 [&>*]:size-6",
  "icon-lg": "size-9 [&>*]:size-7",
  xs: "text-xs px-xxs py-0,75",
  sm: "text-sm px-xs py-xxs",
  md: "text-md px-sm py-xs",
  lg: "text-lg px-sm py-sm",
  xl: "text-xl px-md py-md",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  "5xl": "text-5xl",
  "6xl": "text-6xl",
  "7xl": "text-7xl",
  "8xl": "text-8xl",
  "9xl": "text-9xl",
};

export type Size = keyof typeof classBySize;
