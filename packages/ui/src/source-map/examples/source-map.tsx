import { SourceMap } from "@kumi/ui/source-map"

export default function SourceMapDemo() {
  return (
    <SourceMap
      documentTitle="msa-amendment-09.txt"
      documentBody="Master Services Agreement renewal runs for 24 months starting Jan 15, 2027. Monthly platform commit is $4,200 with Net 30 settlement terms."
      fields={[
        { id: "f1", label: "Term", value: "24 months", snippet: "24 months" },
        { id: "f2", label: "Effective", value: "Jan 15, 2027", snippet: "Jan 15, 2027" },
        { id: "f3", label: "Commit", value: "$4,200 / mo", snippet: "$4,200" },
        { id: "f4", label: "Late fee", value: null },
      ]}
    />
  )
}
