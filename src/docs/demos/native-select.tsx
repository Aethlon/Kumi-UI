import { Label } from "@/components/ui/label"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"

export default function NativeSelectDemo() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="demo-native">Relay channel</Label>
      <NativeSelect id="demo-native" defaultValue="0420">
        <NativeSelectOption value="0420">RELAY-0420</NativeSelectOption>
        <NativeSelectOption value="013f">RELAY-013F</NativeSelectOption>
        <NativeSelectOption value="b77c">RELAY-B77C</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}
