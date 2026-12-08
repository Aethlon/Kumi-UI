import { PetriNet } from "@/components/ui/petri-net"

export default function PetriNetDemo() {
  return (
    <PetriNet
      places={[
        { id: "requested", label: "Refresh requested", tokens: 2 },
        { id: "refreshing", label: "Refreshing token", tokens: 0 },
        { id: "stored", label: "Session stored", tokens: 1 },
        { id: "expired", label: "Session expired", tokens: 0 },
      ]}
      transitions={[
        { id: "start", label: "Start refresh", inputs: ["requested"], outputs: ["refreshing"] },
        { id: "store", label: "Store session", inputs: ["refreshing"], outputs: ["stored"] },
        { id: "expire", label: "Expire session", inputs: ["stored"], outputs: ["expired"] },
        { id: "requeue", label: "Requeue refresh", inputs: ["expired"], outputs: ["requested"] },
      ]}
    />
  )
}
