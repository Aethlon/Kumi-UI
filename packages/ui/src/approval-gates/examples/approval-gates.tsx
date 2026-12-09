import { ApprovalGates } from "@kumi/ui/approval-gates"

export default function ApprovalGatesDemo() {
  return (
    <ApprovalGates
      title="Approvals"
      subtitle="Launch the new pricing page"
      gates={[
        {
          id: "g1",
          agent: "Growth agent",
          tool: "mailer.send",
          action: "Email 1,284 trial users",
          args: '{ "segment": "trial-14d", "template": "pricing-v2", "batch": 500 }',
          risk: "high",
          holdsSteps: 2,
          beforeThis: [
            "Updated enterprise & pro copy in pricing.ts",
            "Verified Stripe checkout webhook events in staging",
          ],
          touches: ["campaigns/trial-14d", "mailer/pricing-v2.mjml"],
        },
        {
          id: "g2",
          agent: "Coder",
          tool: "git.apply",
          action: "Change prices in pricing.ts",
          args: '{ "file": "src/config/pricing.ts", "proMonthly": 49 }',
          risk: "medium",
          holdsSteps: 1,
          beforeThis: ["Ran billing unit suite (18/18 green)"],
          touches: ["src/config/pricing.ts", "tests/pricing.test.ts"],
        },
      ]}
      decided={[
        {
          id: "d-prev",
          agent: "Coder",
          action: "Run the database migration",
          decision: "approved",
          time: "6m ago",
          args: '{ "migration": "20261209_add_tier_limits", "concurrent": true }',
        },
      ]}
    />
  )
}
