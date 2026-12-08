import { TokenBudget } from "@/components/ui/token-budget"

export default function TokenBudgetDemo() {
  return (
    <TokenBudget
      limit={25000}
      runs={[
        { id: "run-1", tokens: 12400 },
        { id: "run-2", tokens: 9800 },
        { id: "run-3", tokens: 21300 },
        { id: "run-4", tokens: 31600 },
        { id: "run-5", tokens: 15200 },
        { id: "run-6", tokens: 27400 },
        { id: "run-7", tokens: 11800 },
        { id: "run-8", tokens: 19800 },
        { id: "run-9", tokens: 33100 },
        { id: "run-10", tokens: 14300 },
        { id: "run-11", tokens: 22600 },
        { id: "run-12", tokens: 16900 },
      ]}
    />
  )
}
