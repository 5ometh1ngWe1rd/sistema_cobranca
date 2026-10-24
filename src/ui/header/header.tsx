import cn from "@/lib/tailwind/cn";
import { HeaderProps } from "./header.types";

export default function Header(props: HeaderProps) {
    return (
        <header className={cn(["flex items-center justify-between w-full mb-4", props.className])}>
            {props.children}
        </header>
    );
}