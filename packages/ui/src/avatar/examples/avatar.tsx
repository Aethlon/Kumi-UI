import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@kumi/ui/avatar"
import { useDemoValues } from "@kumi/ui/playground"

type AvatarValues = { size: "sm" | "default" | "lg" }

export default function AvatarDemo() {
  const v = useDemoValues<AvatarValues>("avatar")

  return (
    <div className="grid gap-6">
      <div className="flex items-center gap-3">
        <Avatar size={v.size}>
          <AvatarFallback>JK</AvatarFallback>
        </Avatar>
        <Avatar size={v.size}>
          <AvatarFallback>AM</AvatarFallback>
        </Avatar>
        <Avatar size={v.size}>
          <AvatarFallback>SV</AvatarFallback>
        </Avatar>
      </div>
      <AvatarGroup>
        <Avatar size={v.size}>
          <AvatarFallback>JK</AvatarFallback>
        </Avatar>
        <Avatar size={v.size}>
          <AvatarFallback>AM</AvatarFallback>
        </Avatar>
        <Avatar size={v.size}>
          <AvatarFallback>SV</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+4</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}
