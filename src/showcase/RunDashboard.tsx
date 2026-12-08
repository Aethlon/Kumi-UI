import { Badge } from "@/components/ui/badge"
import { CountUp } from "@/components/ui/count-up"
import { Progress } from "@/components/ui/progress"
import { Stat } from "@/components/ui/stat"
import { Stepper } from "@/components/ui/stepper"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type RunStatus = "RUNNING" | "SUCCESS" | "FAILED"

interface Run {
  id: string
  agent: string
  status: RunStatus
  tokens: string
  duration: string
  started: string
}

const RUNS: Run[] = [
  {
    id: "#R-1042",
    agent: "Scrub Agent",
    status: "RUNNING",
    tokens: "48 291",
    duration: "00:02:41",
    started: "08:41:32",
  },
  {
    id: "#R-1041",
    agent: "Index Sweep",
    status: "SUCCESS",
    tokens: "12 480",
    duration: "00:01:08",
    started: "08:38:05",
  },
  {
    id: "#R-1040",
    agent: "Model Eval",
    status: "SUCCESS",
    tokens: "96 312",
    duration: "00:04:12",
    started: "08:32:51",
  },
  {
    id: "#R-1039",
    agent: "Relay Mapper",
    status: "FAILED",
    tokens: "3 204",
    duration: "00:00:47",
    started: "08:30:22",
  },
  {
    id: "#R-1038",
    agent: "Log Compactor",
    status: "SUCCESS",
    tokens: "21 097",
    duration: "00:02:03",
    started: "08:26:14",
  },
  {
    id: "#R-1037",
    agent: "Policy Auditor",
    status: "SUCCESS",
    tokens: "9 812",
    duration: "00:01:54",
    started: "08:21:48",
  },
  {
    id: "#R-1036",
    agent: "Runbook Draft",
    status: "SUCCESS",
    tokens: "33 655",
    duration: "00:03:26",
    started: "08:15:09",
  },
]

function StatusBadge({ status }: { status: RunStatus }) {
  if (status === "RUNNING") {
    return (
      <Badge className="bg-brand/10 font-dotmatrix text-brand">
        <span className="size-1.5 rounded-full bg-brand animate-pulse" />
        RUNNING
      </Badge>
    )
  }
  if (status === "FAILED") {
    return (
      <Badge
        variant="destructive"
        className="font-dotmatrix text-destructive"
      >
        FAILED
      </Badge>
    )
  }
  return (
    <Badge
      variant="ghost"
      className="font-dotmatrix text-muted-foreground"
    >
      SUCCESS
    </Badge>
  )
}

const QUEUE_WAITING = [
  { name: "Model eval", eta: "00:00:42", progress: 42 },
  { name: "Log compaction", eta: "00:01:18", progress: 18 },
]

function RunDashboard() {
  return (
    <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        <Stat
          label="Active runs"
          live
          value={<CountUp value={12} />}
        />
        <Stat
          label="Success rate"
          trend="up"
          delta="+0.4%"
          value={
            <>
              <CountUp value={99.2} decimals={1} />
              %
            </>
          }
        />
        <Stat label="Avg duration" value="00:04:12" />
        <Stat
          label="Tokens burned"
          trend="down"
          delta="-12.1%"
          value={<CountUp value={128400} />}
        />
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-[1fr_280px]">
        <div className="min-w-0">
          <Table>
            <TableHeader className="[&_tr]:border-0">
              <TableRow className="border-0">
                <TableHead>Run</TableHead>
                <TableHead>Agent</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Tokens</TableHead>
                <TableHead className="text-right">Duration</TableHead>
                <TableHead className="text-right">Started</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="[&_tr:last-child]:border-0">
              {RUNS.map((run) => (
                <TableRow key={run.id} className="border-0">
                  <TableCell className="font-dotmatrix text-muted-foreground">
                    {run.id}
                  </TableCell>
                  <TableCell className="text-foreground">
                    {run.agent}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={run.status} />
                  </TableCell>
                  <TableCell className="text-right font-dotmatrix text-muted-foreground">
                    {run.tokens}
                  </TableCell>
                  <TableCell className="text-right font-dotmatrix text-muted-foreground">
                    {run.duration}
                  </TableCell>
                  <TableCell className="text-right font-dotmatrix text-muted-foreground">
                    {run.started}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <aside className="rounded-2xl bg-muted/40 p-5">
          <p className="text-micro">Queue</p>
          <div className="mt-6 grid gap-6">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-normal text-sm text-foreground">
                  Index sweep
                </p>
                <span className="font-dotmatrix text-xs text-brand">
                  ACTIVE
                </span>
              </div>
              <Stepper
                className="mt-4"
                steps={["Scrub", "Plan", "Execute"]}
                current={1}
              />
            </div>
            <div className="grid gap-5">
              {QUEUE_WAITING.map((queued) => (
                <div key={queued.name}>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-normal text-sm text-muted-foreground">
                      {queued.name}
                    </p>
                    <span className="font-dotmatrix text-xs text-muted-foreground">
                      {queued.eta}
                    </span>
                  </div>
                  <Progress value={queued.progress} className="mt-2 w-full" />
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export { RunDashboard }
