import { VariantColor } from "../types";

export type BadgeNumericProps = Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> & { value: number };
export type BadgeTextProps = React.HTMLAttributes<HTMLSpanElement> & { variant?: VariantColor };
