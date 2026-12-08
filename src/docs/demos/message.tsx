import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"
import { Bubble, BubbleContent } from "@/components/ui/bubble"

export default function MessageDemo() {
  return (
    <MessageGroup className="max-w-md">
      <Message>
        <MessageAvatar>AM</MessageAvatar>
        <MessageContent>
          <MessageHeader>Assistant · 08:41</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>
              Vector search returned 128 chunks. Scoring relevance now.
            </BubbleContent>
          </Bubble>
          <MessageFooter>1.2s</MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageAvatar>JK</MessageAvatar>
        <MessageContent>
          <MessageHeader>Operator · 08:42</MessageHeader>
          <Bubble align="end">
            <BubbleContent>Ship the top 10 to the console.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}
