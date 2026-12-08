import { Button } from "@kumi/ui/button"
import { ButtonGroup } from "@kumi/ui/button-group"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"

export default function ButtonGroupDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup>
        <Button variant="outline"><ChevronLeftIcon />Prev</Button>
        <Button variant="outline">1</Button>
        <Button variant="outline">2</Button>
        <Button variant="outline">Next<ChevronRightIcon /></Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical">
        <Button variant="secondary" size="sm">Outer</Button>
        <Button variant="secondary" size="sm">Inner</Button>
      </ButtonGroup>
    </div>
  )
}
