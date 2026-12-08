import { ExecutionControls } from "@kumi/ui/execution-controls"

export default function ExecutionControlsDemo() {
  return (
    <ExecutionControls
      onPause={() => undefined}
      onResume={() => undefined}
      onCancel={() => undefined}
      onRetry={() => undefined}
    />
  )
}
