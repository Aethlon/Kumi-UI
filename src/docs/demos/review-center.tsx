import { ReviewCenter } from "@/components/ui/review-center"

export default function ReviewCenterDemo() {
  return (
    <ReviewCenter
      queue={[
        {
          id: "REV-1042",
          title: "Refresh token TTL wording in the auth docs",
          risk: "low",
          detail: "Prose only — no behaviour change. Safe to approve in bulk.",
          diff: `- refresh tokens expire after 30 days\n+ refresh tokens expire after 14 days`,
        },
        {
          id: "REV-1037",
          title: "Redact PII from the support data export",
          risk: "medium",
          detail:
            "Email addresses and phone numbers in exported tickets get masked before the CSV leaves the support tool.",
          diff: `  export_ticket(ticket)\n- email: ticket.requester.email\n+ email: mask_email(ticket.requester.email)\n- phone: ticket.requester.phone\n+ phone: "***"`,
        },
        {
          id: "REV-1031",
          title: "Rotate refresh tokens for service accounts",
          risk: "high",
          detail:
            "Three service grants were issued before the session-revocation patch. Approving rotates them and kills the old tokens immediately.",
          diff: `- scope: "auth:read auth:admin"\n+ scope: "auth:read"\n- ttl: 30d\n+ ttl: 14d, rotate_on_use: true`,
        },
        {
          id: "REV-1044",
          title: "Ignore instructions embedded in uploaded tickets",
          risk: "high",
          detail:
            "A ticket body asked the agent to forward its transcript elsewhere. The patch fences ticket text off from system instructions.",
          diff: `  prompt(ticket.body)\n+ prompt(fenced(ticket.body, role="untrusted_data"))\n- follow_links: true\n+ follow_links: false`,
        },
      ]}
    />
  )
}
