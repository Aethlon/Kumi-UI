import { CodeArtifact } from "@/components/ui/code-artifact"

export default function CodeArtifactDemo() {
  return (
    <CodeArtifact
      filename="relay-status.ts"
      language="ts"
      version="V3"
      code={'export const relay = await kumi.relays.get("relay-07")\nreturn relay.status'}
    />
  )
}
