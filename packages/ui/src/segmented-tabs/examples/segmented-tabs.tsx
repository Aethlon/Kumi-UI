import { SegmentedTabs, SegmentedTabsContent, SegmentedTabsList, SegmentedTabsTrigger } from "@kumi/ui/segmented-tabs"

const VIEWS = {
  day: { body: "Aggregated across the last 24 hours.", meta: "WINDOW / 24H — SAMPLES / 1,440" },
  week: { body: "Aggregated across the last 7 days, grouped by day.", meta: "WINDOW / 7D — SAMPLES / 10,080" },
  month: { body: "Aggregated across the last 30 days, grouped by week.", meta: "WINDOW / 30D — SAMPLES / 43,200" },
} as const

export default function SegmentedTabsDemo() {
  return (
    <SegmentedTabs defaultValue="day" className="max-w-md">
      <SegmentedTabsList aria-label="Time window">
        <SegmentedTabsTrigger value="day">Day</SegmentedTabsTrigger>
        <SegmentedTabsTrigger value="week">Week</SegmentedTabsTrigger>
        <SegmentedTabsTrigger value="month">Month</SegmentedTabsTrigger>
      </SegmentedTabsList>
      {Object.entries(VIEWS).map(([value, view]) => (
        <SegmentedTabsContent key={value} value={value} className="mt-5">
          <p className="text-sm font-normal text-muted-foreground">{view.body}</p>
          <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{view.meta}</p>
        </SegmentedTabsContent>
      ))}
    </SegmentedTabs>
  )
}
