import { TestResultsCard, type TestResultsCardTest } from "@kumi/ui/test-results-card"

const TESTS: TestResultsCardTest[] = [
  { id: "t1", name: "DiffViewerPro renders gutter numbers", state: "pass", duration: "812ms" },
  { id: "t2", name: "PatchView copies patch text", state: "pass", duration: "204ms" },
  { id: "t3", name: "BranchPanel selects a branch", state: "fail", duration: "1.2s", error: "expected feat to be selected, got main" },
  { id: "t4", name: "PrStatus rerun queue", state: "pass", duration: "96ms" },
  { id: "t5", name: "visual regression (baselines pending)", state: "skip" },
]

export default function TestResultsCardDemo() {
  return (
    <div className="w-full max-w-md">
      <TestResultsCard tests={TESTS} title="diff-viewer-pro suite" />
    </div>
  )
}
