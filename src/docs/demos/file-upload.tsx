import { FileUpload } from "@/components/ui/file-upload"

export default function FileUploadDemo() {
  return (
    <FileUpload
      label="Drop reference files here"
      description="PNG, PDF or text — up to 25 MB each"
    />
  )
}
