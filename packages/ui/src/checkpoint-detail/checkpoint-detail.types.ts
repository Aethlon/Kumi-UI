export interface CheckpointDetailData {
  id: string
  label: string
  time: string
  step?: number
  branch?: string
  author?: string
  authorRole?: string
  note?: string
  filesChanged?: number
  tokens?: string
  status?: "saved" | "restored"
}

export interface CheckpointDetailProps {
  checkpoint: CheckpointDetailData | null
  title?: string
  restoring?: boolean
  onRestore?: (id: string) => void
  density?: "comfortable" | "compact"
  className?: string
}
