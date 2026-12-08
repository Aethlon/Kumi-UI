import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function CardDemo() {
  return (
    <Card className="max-w-sm">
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
