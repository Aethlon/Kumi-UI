import { IncidentCard } from "@kumi/ui/incident-card"

export function IncidentCardExample() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <IncidentCard
        title="Elevated 5xx on checkout API"
        severity="sev2"
        status="investigating"
        startedAt="08:42"
        duration="24m"
        summary="Error budget burning at 3× the alert threshold. Payments unaffected so far."
        responders={[
          { id: "ana", name: "Ana Ruiz", initials: "AR", role: "Incident lead" },
          { id: "sam", name: "Sam Okafor", initials: "SO" },
          { id: "lee", name: "Lee Park", initials: "LP" },
        ]}
      />
      <IncidentCard
        title="Search latency spike"
        severity="sev3"
        status="resolved"
        startedAt="06:10"
        duration="18m"
        summary="Replica caught up; latency back under 200 ms."
        responders={[{ id: "mia", name: "Mia Chen", initials: "MC" }]}
      />
    </div>
  )
}
