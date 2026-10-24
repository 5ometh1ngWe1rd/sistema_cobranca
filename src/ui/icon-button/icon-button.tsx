import cn from "@/lib/tailwind/cn";
import { IconButtonProps } from "./icon-button.types";

export default function IconButton(props: IconButtonProps) {
  const classNameByVariant =
    props.variant === "dark"
      ? "bg-dark text-light-foreground hover:bg-dark/95 active:bg-dark/80"
      : props.variant === "ghost"
        ? "bg-transparent text-foreground hover:bg-neutral-background active:bg-primary-background/15 ring-primary/40"
        : props.variant === "light-dark"
          ? "bg-background text-foreground hover:bg-foreground hover:text-light-foreground active:bg-foreground/80 ring-foreground/40"
          : "bg-primary text-light-foreground hover:bg-primary/95 active:bg-primary/80";

  return (
    <button
      ref={props.ref}
      onClick={props.onClick}
      aria-label={props["aria-label"]}
      title={props["aria-label"]}
      className={cn([
        "flex flex-shrink-0 justify-center rounded-full p-[.4rem] outline-none ring-primary/20 transition-colors duration-300 focus:ring-2",
        classNameByVariant,
        props.className,
      ])}
    >
      {props.children}
    </button>
  );
}
