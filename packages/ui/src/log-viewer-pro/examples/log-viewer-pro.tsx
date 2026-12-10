import { LogViewerPro, type LogViewerProLine } from "@kumi/ui/log-viewer-pro"

const LINES: LogViewerProLine[] = [
  { id: "1", time: "08:42:01", level: "info", text: "worker-3 connected to queue" },
  { id: "2", time: "08:42:03", level: "warn", text: "retrying request to api after timeout (attempt 2 of 5)" },
  { id: "3", time: "08:42:04", level: "success", text: "job #A013F finished in 412ms" },
  { id: "4", time: "08:42:06", level: "error", text: "retry budget exhausted for worker-3 — dropping job #A0140" },
  { id: "5", time: "08:42:09", level: "debug", text: "heartbeat ack in 3ms; queue depth 0; cache hit ratio 0.98" },
  { id: "6", time: "08:42:12", level: "info", text: "deploy hook fired for build 1.4.2 with a very long payload line that only stays readable when word wrap is switched on in the viewer above" },
]

export default function LogViewerProExample() {
  return <LogViewerPro lines={LINES} />
}
