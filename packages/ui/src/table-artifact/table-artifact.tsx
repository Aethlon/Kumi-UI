import { Artifact } from "../artifact/artifact"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"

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
      <div className="min-w-0 overflow-x-auto overscroll-contain">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column.key} scope="col" className="text-micro">
                  {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody className="s02-list-in">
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
            {rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={Math.max(1, columns.length)}
                  className="text-center font-normal text-muted-foreground"
                >
                  No rows yet.
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </div>
    </Artifact>
  )
}

export { TableArtifact }
export type { TableArtifactColumn, TableArtifactRow }
