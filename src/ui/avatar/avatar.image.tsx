import * as Avatar from "@radix-ui/react-avatar";
import { AvatarImageProps } from "./types";
import React from "react";

export default function Image(props: AvatarImageProps) {
  return <Avatar.Image {...props} />;
}
