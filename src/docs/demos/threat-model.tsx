import { ThreatModel } from "@/components/ui/threat-model"

export default function ThreatModelDemo() {
  return (
    <ThreatModel
      trustedLabel="Trusted zone"
      untrustedLabel="Public zone"
      nodes={[
        { id: "user", label: "User", kind: "actor", trust: "untrusted" },
        { id: "browser", label: "Browser app", kind: "process", trust: "untrusted" },
        { id: "idp", label: "External IdP", kind: "external", trust: "untrusted" },
        { id: "gateway", label: "API gateway", kind: "process", trust: "trusted" },
        { id: "auth", label: "Auth service", kind: "process", trust: "trusted" },
        { id: "tokens", label: "Token store", kind: "store", trust: "trusted" },
        { id: "audit", label: "Audit log", kind: "store", trust: "trusted" },
      ]}
      flows={[
        { from: "user", to: "browser", label: "credentials", risk: "warn" },
        { from: "browser", to: "gateway", label: "session cookie" },
        { from: "gateway", to: "auth", label: "refresh grant" },
        { from: "auth", to: "tokens", label: "signing keys", risk: "high" },
        { from: "idp", to: "auth", label: "id_token", risk: "warn" },
        { from: "auth", to: "audit", label: "audit event" },
        { from: "tokens", to: "gateway", label: "token lookup", risk: "warn" },
      ]}
    />
  )
}
