import { RootCauseTree } from "@/components/ui/root-cause-tree"

export default function RootCauseTreeDemo() {
  return (
    <RootCauseTree
      failure="New deploys failing health checks"
      hypotheses={[
        {
          label: "Bad build artefact",
          status: "ruled-out",
          detail: "Same artefact passes locally and in staging.",
        },
        {
          label: "Token endpoint returning 503",
          status: "confirmed",
          detail: "Auth service saturated after the refresh-token rotation; health checks time out before boot finishes.",
        },
        {
          label: "Migration holding a lock",
          status: "checking",
          detail: "Waiting on the database lock graph from the last two deploys.",
        },
        {
          label: "Load balancer misroute",
          status: "ruled-out",
          detail: "Traffic split matches the release manifest.",
        },
      ]}
    />
  )
}
