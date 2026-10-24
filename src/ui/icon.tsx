import React from "react";

const SIZE_DEFAULT = "24";

type IconBaseProps = React.SVGAttributes<SVGElement>;
type IconProps = Omit<React.SVGAttributes<SVGElement>, "children">;

function IconSVG({
  xmlns,
  width,
  height,
  viewBox,
  fill,
  stroke,
  strokeWidth,
  strokeLinecap,
  strokeLinejoin,
  ...props
}: IconBaseProps) {
  return (
    <svg
      {...props}
      xmlns={xmlns ?? "http://www.w3.org/2000/svg"}
      width={width ?? SIZE_DEFAULT}
      height={height ?? SIZE_DEFAULT}
      viewBox={viewBox ?? "0 0 24 24"}
      fill={fill ?? "none"}
      stroke={stroke ?? "currentColor"}
      strokeWidth={strokeWidth ?? "2"}
      strokeLinecap={strokeLinecap ?? "round"}
      strokeLinejoin={strokeLinejoin ?? "round"}
    >
      {props.children}
    </svg>
  );
}

export function FlagIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M7 22V2l10 5-10 5" />
    </IconSVG>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </IconSVG>
  );
}

export function UserAssigneeIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M2 21a8 8 0 0 1 13.292-6" />
      <circle cx="10" cy="8" r="5" />
      <path d="M19 16v6" />
      <path d="M22 19h-6" />
    </IconSVG>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M5 12h14" />
    </IconSVG>
  );
}

export function ChevronUpDownIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="m7 15 5 5 5-5" />
      <path d="m7 9 5-5 5 5" />
    </IconSVG>
  );
}

export function ChevronUpIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="m18 15-6-6-6 6" />
    </IconSVG>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="m6 9 6 6 6-6" />
    </IconSVG>
  );
}

export function MessageCircleIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </IconSVG>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </IconSVG>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
    </IconSVG>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </IconSVG>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </IconSVG>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="m15 18-6-6 6-6" />
    </IconSVG>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="m9 18 6-6-6-6" />
    </IconSVG>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </IconSVG>
  );
}

export function FilterIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M3 6h18" />
      <path d="M7 12h10" />
      <path d="M10 18h4" />
    </IconSVG>
  );
}

export function EllipsisIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="19" r="1" />
    </IconSVG>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M20 6 9 17l-5-5" />
    </IconSVG>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </IconSVG>
  );
}

export function ArrowRightLeftIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="m16 3 4 4-4 4" />
      <path d="M20 7H4" />
      <path d="m8 21-4-4 4-4" />
      <path d="M4 17h16" />
    </IconSVG>
  );
}

export function ClipboardListIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M12 11h4" />
      <path d="M12 16h4" />
      <path d="M8 11h.01" />
      <path d="M8 16h.01" />
    </IconSVG>
  );
}

export function UserRoundIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <circle cx="12" cy="8" r="5" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </IconSVG>
  );
}

export function ChartLineIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="m19 9-5 5-4-4-3 3" />
    </IconSVG>
  );
}

export function SelectMousePointerIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" />
      <path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
    </IconSVG>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path
        d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 
          3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 
          1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
      />
    </IconSVG>
  );
}

export function ShareIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
    </IconSVG>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 7.5 12" />
    </IconSVG>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </IconSVG>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </IconSVG>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </IconSVG>
  );
}

export function GoogleIcon({ viewBox, preserveAspectRatio, ...props }: IconProps) {
  return (
    <IconSVG {...props} viewBox={viewBox ?? "-3 0 262 262"} preserveAspectRatio={preserveAspectRatio ?? "xMidYMid"}>
      <path
        d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 
        42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"
        fill="#4285F4"
      />
      <path
        d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 
        0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"
        fill="#34A853"
      />
      <path
        d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 
        89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782"
        fill="#FBBC05"
      />
      <path
        d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 
        71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"
        fill="#EB4335"
      />
    </IconSVG>
  );
}

export function OutlookIcon({ viewBox, ...props }: IconProps) {
  return (
    <IconSVG {...props} viewBox={viewBox ?? "0 0 32 32"}>
      <title>file_type_outlook</title>
      <path
        d="M19.484,7.937v5.477L21.4,14.619a.489.489,0,0,0,.21,0l8.238-5.554a1.174,1.174,0,0,0-.959-1.128Z"
        style={{ fill: "#0072c6" }}
      />
      <path
        d="M19.484,15.457l1.747,1.2a.522.522,0,0,0,.543,0c-.3.181,8.073-5.378,8.073-5.378V21.345a1.408,1.408,0,0,1-1.49,1.555H19.483V15.457Z"
        style={{ fill: "#0072c6" }}
      />
      <path
        d="M10.44,12.932a1.609,1.609,0,0,0-1.42.838,4.131,4.131,0,0,0-.526,2.218A4.05,4.05,0,0,0,9.02,18.2a1.6,1.6,0,0,0,2.771.022,4.014,4.014,0,0,0,.515-2.2,4.369,4.369,0,0,0-.5-2.281A1.536,1.536,0,0,0,10.44,12.932Z"
        style={{ fill: "#0072c6" }}
      />
      <path
        d="M2.153,5.155V26.582L18.453,30V2ZM13.061,19.491a3.231,3.231,0,0,1-2.7,1.361,3.19,3.19,0,0,1-2.64-1.318A5.459,5.459,0,0,1,6.706,16.1a5.868,5.868,0,0,1,1.036-3.616A3.267,3.267,0,0,1,10.486,11.1a3.116,3.116,0,0,1,2.61,1.321,5.639,5.639,0,0,1,1,3.484A5.763,5.763,0,0,1,13.061,19.491Z"
        style={{ fill: "#0072c6" }}
      />
    </IconSVG>
  );
}

export function FileJsonIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" />
      <path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" />
    </IconSVG>
  );
}

export function SparklesIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
      <path d="M4 17v2" />
      <path d="M5 18H3" />
    </IconSVG>
  );
}

export function LogOutIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" x2="9" y1="12" y2="12" />
    </IconSVG>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </IconSVG>
  );
}

export function CreditCardIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </IconSVG>
  );
}

export function CircleHelpIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </IconSVG>
  );
}

export function LoaderCircleIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </IconSVG>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <IconSVG {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </IconSVG>
  );
}

export function TagIcon(props: IconProps) {
  return (
    <IconSVG {...props} className="lucide lucide-tag-icon lucide-tag">
      <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
      <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
    </IconSVG>
  );
}

export function TagsIcon(props: IconProps) {
  return (
    <IconSVG {...props} className="lucide lucide-tags-icon lucide-tags">
      <path d="m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19" />
      <path d="M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z" />
      <circle cx="6.5" cy="9.5" r=".5" fill="currentColor" />
    </IconSVG>
  );
}

export function PaperClipIcon(props: IconProps) {
  return (
    <IconSVG {...props} className="lucide lucide-paperclip-icon lucide-paperclip">
      <path d="M13.234 20.252 21 12.3" />
      <path d="m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486" />
    </IconSVG>
  );
}

export function UploadIcon(props: IconProps) {
  return (
    <IconSVG {...props} className="lucide lucide-upload-icon lucide-upload">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" x2="12" y1="3" y2="15" />
    </IconSVG>
  );
}

export function SquarePenEditIcon(props: IconProps) {
  return (
    <IconSVG {...props} className="lucide lucide-square-pen-icon lucide-square-pen">
      <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
    </IconSVG>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <IconSVG {...props} className="lucide lucide-trash2-icon lucide-trash-2">
  <path d="M3 6h18" />
  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  <line x1="10" x2="10" y1="11" y2="17" />
  <line x1="14" x2="14" y1="11" y2="17" />
    </IconSVG>
  );
}

/*    xmlns={xmlns ?? "http://www.w3.org/2000/svg"}
      width={width ?? SIZE_DEFAULT}
      height={height ?? SIZE_DEFAULT}
      viewBox={viewBox ?? "0 0 24 24"}
      fill={fill ?? "none"}
      stroke={stroke ?? "currentColor"}
      strokeWidth={strokeWidth ?? "2"}
      strokeLinecap={strokeLinecap ?? "round"}
      strokeLinejoin={strokeLinejoin ?? "round"} = 24
      */
