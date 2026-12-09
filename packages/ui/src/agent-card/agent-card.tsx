import { Avatar, AvatarFallback } from "../avatar/avatar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../card/card"
import { Progress } from "../progress/progress"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function AgentCard({
  name,
  role,
  status = "idle",
  task,
  progress,
  meta,
  className,
}: {
  name: string
  role?: string
  status?: Status
  task?: string
  progress?: number
  meta?: string
  className?: string
}) {
  return (
    <Card data-slot="agent-card" size="sm" className={cn("w-full max-w-sm", className)}>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar size="lg">
            <AvatarFallback className="font-dotmatrix text-xs">{initials(name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <CardTitle className="truncate">{name}</CardTitle>
            {role ? <CardDescription className="truncate text-xs">{role}</CardDescription> : null}
          </div>
          <StatusIndicator status={status} className="shrink-0" />
        </div>
      </CardHeader>

      {task || progress !== undefined ? (
        <CardContent className="flex flex-col gap-2">
          {task ? <p className="text-sm font-normal text-muted-foreground">{task}</p> : null}
          {progress !== undefined ? (
            <Progress value={progress} aria-label={`${name} task progress`} />
          ) : null}
        </CardContent>
      ) : null}

      {meta ? (
        <CardFooter>
          <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">{meta}</p>
        </CardFooter>
      ) : null}
    </Card>
  )
}

export { AgentCard }
