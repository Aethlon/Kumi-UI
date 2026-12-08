import { Stack } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@kumi/ui/empty"
import { useDemoValues } from "@kumi/ui/playground"

type EmptyValues = { variant: "default" | "icon" }

export default function EmptyDemo() {
  const v = useDemoValues<EmptyValues>("empty")

  return (
    <Empty className="h-64">
      <EmptyHeader>
        <EmptyMedia variant={v.variant}>
          <Stack size={16} weight="light" />
        </EmptyMedia>
        <EmptyTitle>No telemetry yet</EmptyTitle>
      </EmptyHeader>
      <EmptyContent>
        <EmptyDescription>
          Runs will appear here once the agent fleet reports in.
        </EmptyDescription>
        <Button size="sm" variant="outline">
          Configure source
        </Button>
      </EmptyContent>
    </Empty>
  )
}
