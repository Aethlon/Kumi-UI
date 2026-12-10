import { SmartView } from "@kumi/ui/smart-view"

export default function SmartViewDemo() {
  return (
    <div className="w-full max-w-lg">
      <SmartView
        title="Weekly workspace digest"
        meta="12 sources"
        confidence={0.84}
        summary="Traffic recovered after Tuesday, billing exports finished cleanly, and one search shard is still catching up. Select a highlight to read the detail."
        highlights={[
          {
            id: "traffic",
            title: "Traffic recovered",
            tone: "emerald",
            detail: "Visits returned to baseline within six hours of the retry patch landing.",
          },
          {
            id: "billing",
            title: "Billing exports clean",
            tone: "sky",
            detail: "All 40 export jobs finished inside their windows; two ran late but delivered.",
          },
          {
            id: "search",
            title: "Search shard lagging",
            tone: "amber",
            detail: "Shard 7 is 14 minutes behind on merges. No user-visible errors yet.",
          },
          {
            id: "errors",
            title: "Error rate flat",
            tone: "violet",
            detail: "The 5xx rate held at 0.2% all week, inside the usual band.",
          },
        ]}
      />
    </div>
  )
}
