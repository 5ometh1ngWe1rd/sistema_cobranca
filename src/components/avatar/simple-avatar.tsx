import StringUtils from "@/lib/utils/strings.utils";
import * as Avatar from "@/ui/avatar";

export default function Simple(props: { alt?: string; src?: string | null; fallback: string }) {
  return (
    <Avatar.Root className="shrink-0">
      <Avatar.Image src={props.src ?? undefined} alt={props.alt} />
      <Avatar.Fallback>{StringUtils.getInitialsFromName(props.fallback)}</Avatar.Fallback>
    </Avatar.Root>
  );
}
