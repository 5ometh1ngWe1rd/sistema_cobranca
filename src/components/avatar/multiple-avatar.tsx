import StringUtils from "@/lib/utils/strings.utils";
import * as Avatar from "@/ui/avatar";

export default function Multiple(props: {
  avatars: { alt?: string; src?: string | null; fallback: string }[];
  maxToShow: number;
}) {
  const avatarsToShow = props.avatars.slice(0, props.maxToShow);

  return (
    <div className="relative flex items-center">
      {avatarsToShow.map((avatar, idx) => (
        <div key={idx} className={`relative -ml-[1.75rem] first:ml-0`}>
          <Avatar.Root>
            <Avatar.Image src={avatar.src ?? undefined} alt={avatar.src ?? undefined} />
            <Avatar.Fallback>{StringUtils.getInitialsFromName(avatar.fallback)}</Avatar.Fallback>
          </Avatar.Root>
        </div>
      ))}
      {props.avatars.length > props.maxToShow && (
        <div className="z-10 -ml-[1.75rem]">
          <Avatar.Root>
            <Avatar.Fallback>+{props.avatars.length - props.maxToShow}</Avatar.Fallback>
          </Avatar.Root>
        </div>
      )}
    </div>
  );
}
