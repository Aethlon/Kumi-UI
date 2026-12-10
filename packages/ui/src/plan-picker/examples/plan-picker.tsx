import * as React from "react"

import { PlanPicker } from "../plan-picker"

const PLANS = [
  {
    value: "starter",
    title: "Starter",
    description: "For side projects",
    price: 0,
    period: "/ MO",
    features: ["3 projects", "Community support"],
  },
  {
    value: "pro",
    title: "Pro",
    description: "For growing teams",
    price: 20,
    period: "/ MO",
    badge: "POPULAR",
    features: ["Unlimited projects", "Priority support"],
  },
  {
    value: "team",
    title: "Team",
    description: "For companies",
    price: 49,
    period: "/ MO",
    features: ["SSO / SAML", "Audit log"],
  },
]

export default function PlanPickerExample() {
  const [plan, setPlan] = React.useState("pro")
  return (
    <div className="grid w-full max-w-2xl gap-3">
      <PlanPicker plans={PLANS} value={plan} onValueChange={setPlan} />
    </div>
  )
}
