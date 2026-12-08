import { AutonomyDial } from "@/components/ui/autonomy-dial"

export default function AutonomyDialDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <AutonomyDial defaultValue="balanced" />
      <AutonomyDial defaultValue="hands-off" />
    </div>
  )
}
