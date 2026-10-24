import cn from "@/lib/tailwind/cn";
import * as RadixSelect from "@radix-ui/react-select";

export default function Label(props: RadixSelect.SelectLabelProps) {
  return (
    <RadixSelect.Label className={cn(["border-b border-neutral px-[2.4rem] py-[0.4rem] text-sm", props.className])}>
      {props.children}
    </RadixSelect.Label>
  );
}
