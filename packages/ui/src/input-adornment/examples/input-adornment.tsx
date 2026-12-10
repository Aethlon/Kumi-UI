import * as React from "react"

import { SearchIcon, XIcon } from "@kumi/icons"
import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { InputAdornment } from "@kumi/ui/input-adornment"

export function InputAdornmentExample() {
  const [query, setQuery] = React.useState("")

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="input-adornment-search">Search invoices</FieldLabel>
        <InputAdornment
          start={<SearchIcon aria-hidden="true" />}
          end={
            query ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Clear search"
                onClick={() => setQuery("")}
              >
                <XIcon aria-hidden="true" />
              </Button>
            ) : (
              <span className="font-dotmatrix text-xs">{query.length}</span>
            )
          }
        >
          <Input
            id="input-adornment-search"
            type="search"
            value={query}
            placeholder="Invoice number or customer"
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputAdornment>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {query ? `SEARCHING “${query.toUpperCase()}”` : "TYPE TO FILTER"}
        </p>
      </div>
    </div>
  )
}

export default InputAdornmentExample
