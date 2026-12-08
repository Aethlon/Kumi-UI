import { Stack } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyDemo() {
  return (
    <Empty className="h-64">
      <EmptyHeader>
        <EmptyMedia variant="icon">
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
