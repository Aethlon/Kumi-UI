import { CaseModel } from "@kumi/ui/case-model"

export default function CaseModelDemo() {
  return (
    <CaseModel
      stages={[
        {
          id: "triage",
          title: "Incident triage",
          milestone: "Root cause isolated",
          tasks: [
            { id: "c1", label: "Collect error spans", state: "done" },
            { id: "c2", label: "Confirm blast radius", state: "active" },
            { id: "c3", label: "Page on-call SRE", state: "guarded", discretionary: true },
          ],
        },
        {
          id: "remediate",
          title: "Remediation",
          milestone: "Canary verified",
          tasks: [
            { id: "c4", label: "Draft config patch", state: "active" },
            { id: "c5", label: "Rollback backup snapshot", state: "guarded", discretionary: true },
          ],
        },
      ]}
    />
  )
}
