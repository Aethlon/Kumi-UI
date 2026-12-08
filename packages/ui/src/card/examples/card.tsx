import { Button } from "@kumi/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@kumi/ui/card"
import { useDemoValues } from "@kumi/ui/playground"

type CardValues = { size: "default" | "sm" }

export default function CardDemo() {
  const v = useDemoValues<CardValues>("card")

  return (
    <Card size={v.size} className="w-80 max-w-sm">
      <CardHeader>
        <CardTitle className="font-normal">Relay 0420</CardTitle>
        <CardDescription>Primary uplink channel</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-1 font-dotmatrix text-xs text-muted-foreground">
          <p>STATE / ACTIVE</p>
          <p>THROTTLE / 62%</p>
          <p>UPDATED / 08:41:32</p>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="ghost" size="sm">
          Inspect
        </Button>
        <Button size="sm">Deploy</Button>
      </CardFooter>
    </Card>
  )
}
