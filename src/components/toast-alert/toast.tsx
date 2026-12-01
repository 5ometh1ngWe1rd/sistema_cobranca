import * as React from "react";
import { Toast } from "radix-ui";
import { useDictionary } from "@/hooks";
import ProgressDemo from "../../context/progress-bar";

const ToastDemo = () => {
  const [open, setOpen] = React.useState(true);
  const { dictionary } = useDictionary();

  return (
    <Toast.Provider swipeDirection="right">
      <Toast.Root
        className="data-[state=closed]:animate-hide data-[state=open]:animate-slideIn data-[swipe=end]:animate-swipeOut grid grid-cols-[auto_max-content] items-center gap-x-[15px] rounded-md border border-neutral bg-background p-[15px] text-foreground shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] [grid-template-areas:_'title_action'_'description_action'] data-[swipe=cancel]:translate-x-0 data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=cancel]:transition-[transform_200ms_ease-out]"
        open={open}
        onOpenChange={setOpen}
      >
        <Toast.Title className="mb-[5px] items-center text-[20px] font-medium text-foreground [grid-area:_title]">
          {dictionary.translation.loading}
        </Toast.Title>
        <Toast.Description asChild className="m-0 text-[13px] leading-[1.3] text-muted-foreground [grid-area:_description]">
          <ProgressDemo />
        </Toast.Description>
      </Toast.Root>
      <Toast.Viewport className="fixed bottom-0 right-0 z-[2147483647] m-0 flex w-[390px] max-w-[100vw] list-none flex-col gap-2.5 p-[var(--viewport-padding)] outline-none [--viewport-padding:_25px]" />
    </Toast.Provider>
  );
};

export default ToastDemo;
