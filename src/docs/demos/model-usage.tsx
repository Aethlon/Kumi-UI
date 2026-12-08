import { ModelUsage } from "@/components/ui/model-usage"

export default function ModelUsageDemo() {
  return (
    <ModelUsage
      companies={[
        {
          name: "Atlas Labs",
          models: [
            { label: "Pro", value: 4_200_000, tokens: 4_200_000, cost: 15.75, requests: 18_240, color: "var(--brand)" },
            { label: "Standard", value: 3_100_000, tokens: 3_100_000, cost: 3.88, requests: 21_860, color: "var(--rx-sky)" },
            { label: "Mini", value: 1_800_000, tokens: 1_800_000, cost: 0.27, requests: 32_400, color: "var(--rx-violet)" },
          ],
        },
        {
          name: "Northwind",
          models: [
            { label: "Pro", value: 2_400_000, tokens: 2_400_000, cost: 9.0, requests: 9_610 },
            { label: "Standard", value: 2_900_000, tokens: 2_900_000, cost: 3.63, requests: 24_120 },
            { label: "Mini", value: 2_600_000, tokens: 2_600_000, cost: 0.39, requests: 48_900 },
          ],
        },
        {
          name: "Helium",
          models: [
            { label: "Pro", value: 3_300_000, tokens: 3_300_000, cost: 12.38, requests: 12_050 },
            { label: "Standard", value: 1_900_000, tokens: 1_900_000, cost: 2.38, requests: 15_300 },
            { label: "Mini", value: 900_000, tokens: 900_000, cost: 0.14, requests: 17_800 },
          ],
        },
      ]}
    />
  )
}
