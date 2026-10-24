import { RootProps } from "./nav.types";

export default function Root(props: RootProps) {
  return (
    <nav className={props.className} aria-label={props["aria-label"]}>
      {props.children}
    </nav>
  );
}
