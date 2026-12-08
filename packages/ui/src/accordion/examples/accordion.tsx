import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@kumi/ui/accordion"
import { useDemoValues } from "@kumi/ui/playground"

type AccordionValues = { multiple: boolean }

export default function AccordionDemo() {
  const v = useDemoValues<AccordionValues>("accordion")

  return (
    <Accordion
      multiple={v.multiple}
      defaultValue={["what"]}
      className="w-full max-w-md"
    >
      <AccordionItem value="what">
        <AccordionTrigger>What is System 02?</AccordionTrigger>
        <AccordionContent>
          <p className="font-normal text-sm text-muted-foreground">
            A matte monochrome component library built on Base UI.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="springs">
        <AccordionTrigger>Does it use springs?</AccordionTrigger>
        <AccordionContent>
          <p className="font-normal text-sm text-muted-foreground">
            No. Every transition is a fixed tween with a snappy or smooth
            curve.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="theme">
        <AccordionTrigger>Can I flip to light mode?</AccordionTrigger>
        <AccordionContent>
          <p className="font-normal text-sm text-muted-foreground">
            Yes. The theme control toggles the .light class on the root.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
