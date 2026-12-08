import { MessageActions } from "@/components/ui/message-actions"

export default function MessageActionsDemo() {
  return <MessageActions text="Indexing complete: 128 chunks scored and stored." onRegenerate={() => undefined} />
}
