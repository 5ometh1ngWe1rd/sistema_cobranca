import IconButton from "../icon-button/icon-button";
import ScrollArea from "../scroll-area/scroll-area";
import cn from "@/lib/tailwind/cn";

import { FileJsonIcon } from "../icon";
import { LoggerProps } from "./types";

import * as Modal from "@/ui/modal";

export default function Logger(props: LoggerProps) {
  if (process.env.NODE_ENV !== "development") return undefined;
  else
    return (
      <Modal.Root>
        <Modal.Trigger>
          <IconButton
            aria-label={props.title}
            variant="light-dark"
            className={cn(["fixed bottom-0 end-0 z-[1000] m-md border shadow-lg", props.className])}
          >
            <FileJsonIcon width={18} height={18} />
          </IconButton>
        </Modal.Trigger>
        <Modal.Content size="lg">
          <Modal.Title>{props.title}</Modal.Title>
          <Modal.Body className="!p-0">
            <ScrollArea className="p-sm">
              <Modal.Description className="hidden" />
              <pre className="flex text-info-foreground">
                <code>{JSON.stringify(props.log, null, 2)}</code>
              </pre>
            </ScrollArea>
          </Modal.Body>
        </Modal.Content>
      </Modal.Root>
    );
}
