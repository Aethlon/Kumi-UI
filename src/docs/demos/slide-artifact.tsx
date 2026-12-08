import { SlideArtifact } from "@/components/ui/slide-artifact"

export default function SlideArtifactDemo() {
  return (
    <SlideArtifact
      title="Grid launch brief"
      slides={[
        { title: "The grid at a glance", body: "128 relays live across three regions this week." },
        { title: "What agents need next", body: "Shared memory so runs can pick up where they left off." },
        { title: "Rollout", body: "Open the fleet to the first workspace cohort on Friday." },
      ]}
    />
  )
}
