import { ReadReceipts } from "@/components/ui/read-receipts"

const ROWS = [
  { text: "Sending the revised brief now.", status: "sent" as const, time: "14:02" },
  { text: "Delivered — waiting on the client reply.", status: "delivered" as const, time: "14:05" },
  { text: "Seen and acknowledged by the team.", status: "seen" as const, time: "14:09" },
]

export default function ReadReceiptsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {ROWS.map((row) => (
        <div key={row.status} className="flex items-end justify-between gap-4">
          <p className="text-sm font-normal text-foreground">{row.text}</p>
          <ReadReceipts status={row.status} time={row.time} className="shrink-0" />
        </div>
      ))}
    </div>
  )
}
