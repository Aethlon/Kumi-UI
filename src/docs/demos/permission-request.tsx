import { PermissionRequest } from "@/components/ui/permission-request"

export default function PermissionRequestDemo() {
  return (
    <PermissionRequest
      tool="write_file"
      description="The agent wants to edit src/settings.tsx (24 lines changed)."
    />
  )
}
