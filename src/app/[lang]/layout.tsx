import { ReactNode } from "react";

export default function LangLayout(props: { children: ReactNode; modals: ReactNode }) {
  return (
    <>
      {props.modals}
      {props.children}
    </>
  );
}
