import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const RELAYS = [
  { id: "#A013F", name: "Reflow oven M2", state: "ONLINE", uptime: "99.2%" },
  { id: "USR-2291", name: "Lathe spindle", state: "MIRROR", uptime: "87.4%" },
  { id: "#B77C2", name: "Conveyor belt 4", state: "ONLINE", uptime: "100.0%" },
  { id: "USR-3108", name: "Press station 9", state: "STANDBY", uptime: "61.8%" },
]

export default function TableDemo() {
  return (
    <Table>
      <TableCaption>Relay telemetry, refreshed every 30s.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Relay</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>State</TableHead>
          <TableHead>Uptime</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {RELAYS.map((relay) => (
          <TableRow key={relay.id}>
            <TableCell className="font-dotmatrix">{relay.id}</TableCell>
            <TableCell className="text-foreground">{relay.name}</TableCell>
            <TableCell>
              <Badge variant={relay.state === "ONLINE" ? "default" : "secondary"}>
                {relay.state}
              </Badge>
            </TableCell>
            <TableCell className="font-dotmatrix">{relay.uptime}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
