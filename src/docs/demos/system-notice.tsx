import { InfoIcon } from "@/lib/icons"
import { SystemNotice } from "@/components/ui/system-notice"

export default function SystemNoticeDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <SystemNotice>Today</SystemNotice>
      <p className="text-sm font-normal text-muted-foreground">
        Jonas joined the thread and shared the release checklist.
      </p>
      <SystemNotice icon={<InfoIcon size={14} />}>
        Conversation encrypted
      </SystemNotice>
      <p className="text-sm font-normal text-muted-foreground">
        Priya: build is green, shipping after lunch.
      </p>
    </div>
  )
}
