import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"

export default function DescriptionListDemo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]">
      <DescriptionList>
        <DescriptionItem label="Relay">RELAY-0420</DescriptionItem>
        <DescriptionItem label="State">ACTIVE</DescriptionItem>
        <DescriptionItem label="Throttle">62%</DescriptionItem>
        <DescriptionItem label="Updated">
          <span className="font-dotmatrix">08:41:32</span>
        </DescriptionItem>
      </DescriptionList>
    </div>
  )
}
