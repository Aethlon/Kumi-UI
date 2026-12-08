import { ModelBenchmarkCard } from "@/components/ui/model-benchmark-card"

export default function ModelBenchmarkCardDemo() {
  return (
    <ModelBenchmarkCard
      models={[
        { name: "kumi-reasoner-2", score: 0.94, speed: "1.2S", cost: "$0.04" },
        { name: "kumi-fast-1", score: 0.88, speed: "0.4S", cost: "$0.01" },
        { name: "relay-mini", score: 0.81, speed: "0.2S", cost: "$0.003" },
      ]}
    />
  )
}
