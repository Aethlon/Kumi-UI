import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"

export default function TimelineDemo() {
  return (
    <Timeline className="max-w-md">
      <TimelineItem>
        <TimelineMarker data-complete />
        <TimelineContent>
          <TimelineTime>08:41:32</TimelineTime>
          <TimelineTitle>Dispatch</TimelineTitle>
          <TimelineDescription>
            Playbook PB-09 compiled from the vector store.
          </TimelineDescription>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker data-running />
        <TimelineContent>
          <TimelineTime>08:41:40</TimelineTime>
          <TimelineTitle className="text-brand">Vector search</TimelineTitle>
          <TimelineDescription>
            128 chunks retrieved, relevance scoring.
          </TimelineDescription>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker />
        <TimelineContent>
          <TimelineTime>08:41:43</TimelineTime>
          <TimelineTitle>Tool call</TimelineTitle>
          <TimelineDescription>
            fetch_telemetry on RELAY-0420.
          </TimelineDescription>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}
