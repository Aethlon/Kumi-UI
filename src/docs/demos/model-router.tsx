import { ModelRouter } from "@/components/ui/model-router"

export default function ModelRouterDemo() {
  return (
    <ModelRouter
      title="Gateway routing"
      models={[
        { name: "Mini", share: 0.48, price: "$0.15 / 1M" },
        { name: "Standard", share: 0.34, price: "$1.25 / 1M" },
        { name: "Pro", share: 0.18, price: "$3.75 / 1M" },
      ]}
    />
  )
}
