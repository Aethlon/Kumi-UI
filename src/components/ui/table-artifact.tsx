import { Artifact } from "@/components/ui/artifact"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface TableArtifactColumn {
  key: string
  label: string
}

type TableArtifactRow = Record<string, string | number>

function TableArtifact({
  title,
  columns,
  rows,
  version,
  className,
}: {
  title: string
  columns: TableArtifactColumn[]
  rows: TableArtifactRow[]
  version?: string
  className?: string
}) {
  return (
    <Artifact title={title} version={version} className={className}>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key} className="text-micro">
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {columns.map((column, columnIndex) => (
                <TableCell
                  key={column.key}
                  className={
                    columnIndex === 0
                      ? "font-normal text-foreground"
                      : typeof row[column.key] === "number"
                        ? "font-dotmatrix"
                        : undefined
                  }
                >
                  {String(row[column.key] ?? "")}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Artifact>
  )
}

export { TableArtifact }
export type { TableArtifactColumn, TableArtifactRow }
