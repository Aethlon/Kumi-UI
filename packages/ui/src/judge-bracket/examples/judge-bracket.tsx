import { JudgeBracket } from "@kumi/ui/judge-bracket"

export default function JudgeBracketDemo() {
  return (
    <JudgeBracket
      matches={[
        {
          id: "m1",
          round: "Semifinal 1",
          candidateA: { name: "Draft A · concise", score: 9.2, excerpt: "Caps retries at 5 with jitter and early bailout on 4xx." },
          candidateB: { name: "Draft B · verbose", score: 7.8, excerpt: "Retries every non-200 status across 12 linear attempts." },
          winner: "A",
          reason: "Draft A avoids retry storms on client 4xx responses while keeping idempotency intact.",
        },
        {
          id: "m2",
          round: "Semifinal 2",
          candidateA: { name: "Draft C · strict", score: 8.6, excerpt: "Guards malformed header payloads before circuit breaker opens." },
          candidateB: { name: "Draft D · fallback", score: 8.1, excerpt: "Logs timeout warnings without bounding queue depth." },
          winner: "A",
          reason: "Draft C validates boundary inputs earlier in the middleware chain.",
        },
      ]}
    />
  )
}
