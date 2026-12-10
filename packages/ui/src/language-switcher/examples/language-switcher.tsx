import { useState } from "react"

import { LanguageSwitcher, type LanguageOption } from "@kumi/ui/language-switcher"

export default function LanguageSwitcherExample() {
  const [language, setLanguage] = useState<LanguageOption | null>(null)

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <LanguageSwitcher
          onValueChange={(id, option) => setLanguage({ ...option, id })}
        />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          LANG · {language ? language.code : "EN"}
        </span>
      </div>
      <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground">
        Interface language:{" "}
        <span className="text-foreground">{language ? language.label : "English"}</span>
      </p>
      <LanguageSwitcher variant="quiet" size="sm" label="Small language switcher" />
    </div>
  )
}
