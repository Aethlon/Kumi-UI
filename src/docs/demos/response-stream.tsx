import { ResponseStream } from "@/components/ui/response-stream"

export default function ResponseStreamDemo() {
  return (
    <ResponseStream
      text="I found the stale grant in auth/tokens.ts: service accounts still get a 30-day refresh token with the admin scope baked in. The fix narrows the scope to auth:read, cuts the TTL to 14 days, and rotates the token on every use. Stop me any time and queue a note — I will pick up from the exact character where the stream paused, and the note rides along with the next chunk."
    />
  )
}
