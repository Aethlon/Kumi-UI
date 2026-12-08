import { UserFeedbackCard } from "@/components/ui/user-feedback-card"

export default function UserFeedbackCardDemo() {
  return (
    <UserFeedbackCard
      prompt="How was the incident summary?"
      description="Your rating tunes the next draft — a line on what missed helps most."
    />
  )
}
