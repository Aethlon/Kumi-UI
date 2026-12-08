import { UsageMeter } from "@/components/ui/usage-meter"

export default function UsageMeterDemo() {
  return (
    <UsageMeter
      title="Kumi Growth plan"
      total={882_000}
      limit={1_000_000}
      segments={[
        { label: "Runs", tokens: 512_000, color: "var(--brand)" },
        { label: "Search", tokens: 214_000, color: "var(--rx-sky)" },
        { label: "Embeddings", tokens: 118_000, color: "var(--rx-violet)" },
        { label: "Other", tokens: 38_000, color: "var(--rx-amber)" },
      ]}
      daily={[42_000, 38_500, 51_200, 47_800, 63_400, 58_900, 71_300, 66_100, 74_800, 69_500, 78_200, 82_400, 79_600, 88_000]}
    />
  )
}
