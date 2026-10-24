import { IconSectionProps } from "./types";

export default function IconSection(props: IconSectionProps) {
  return <div className="flex aspect-square h-full flex-shrink-0 items-center justify-center">{props.children}</div>;
}
