import cn from "@/lib/tailwind/cn";
import Button from "@/ui/button";

import { DialogClose } from "@radix-ui/react-dialog";
import { useDictionary } from "@/hooks";

export type DialogButtonsProps = { children?: React.ReactNode; className?: string };

export default function DialogButtons(props: DialogButtonsProps) {
  const { dictionary } = useDictionary();

  return (
    <div className={cn(["flex w-full justify-end gap-md pt-md", props.className])}>
      <DialogClose>
        <Button variant="ghost" aria-label="Cancel">
          {dictionary.translate("cancel")}
        </Button>
      </DialogClose>
      <Button variant="primary" aria-label="Confirm">
        {dictionary.translate("confirm")}
      </Button>
    </div>
  );
}
