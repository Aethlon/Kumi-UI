import { RunWindow } from "@kumi/ui/run-window"

export default function RunWindowDemo() {
  return <RunWindow agent="Index compact worker" defaultStartHour={3} defaultEndHour={9} nowHour={5.5} />
}
