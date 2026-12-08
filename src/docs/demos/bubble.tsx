import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"

export default function BubbleDemo() {
  return (
    <BubbleGroup className="max-w-md">
      <Bubble align="start">
        <BubbleContent>Relay 0420 is online.</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Mirror it to the archive.</BubbleContent>
      </Bubble>
      <Bubble variant="muted" align="start">
        <BubbleContent>Queued for the next run.</BubbleContent>
      </Bubble>
      <Bubble variant="outline" align="start">
        <BubbleContent>Awaiting operator approval.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  )
}
