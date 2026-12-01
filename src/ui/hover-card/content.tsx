import * as HoverCard from "@radix-ui/react-hover-card";
import { HoverCardContentProps } from "./types";
import cn from "@/lib/tailwind/cn";

export default function Content({className, ...props}: HoverCardContentProps) {
    return <HoverCard.Content 
    {...props} 
    className={cn(["w-[300px] rounded-md border border-neutral bg-background p-5 text-foreground shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade data-[side=right]:animate-slideLeftAndFade data-[side=top]:animate-slideDownAndFade data-[state=open]:transition-all",className])}
    sideOffset={5}
    />;
}