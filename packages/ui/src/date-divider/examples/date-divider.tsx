import { DateDivider } from "@kumi/ui/date-divider"

export function DateDividerExample() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <p className="text-sm font-normal text-muted-foreground">
        Priya: Draft is in the shared folder, comments welcome.
      </p>
      <DateDivider date="Yesterday" />
      <p className="text-sm font-normal text-foreground">Marcus: Left two comments on section three.</p>
      <DateDivider date="Today" />
      <p className="text-sm font-normal text-muted-foreground">You: Resolved both — thank you.</p>
    </div>
  )
}

export default DateDividerExample
