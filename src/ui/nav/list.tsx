import { ListProps } from "./nav.types";

export default function List(props: ListProps) {
  return <ul className={props.className}>{props.children}</ul>;
}
