/*
 * SidebarBrand — shared brand header for every sidebar.
 * Brand dot + wordmark + dotmatrix version chip + micro subtitle.
 * Static in icon mode via the group-data selector.
 */
function SidebarBrand({
  title,
  subtitle,
  version,
}: {
  title: string
  subtitle: string
  version?: string
}) {
  return (
    <div className="group-data-[collapsible=icon]:hidden">
      <div className="flex items-center gap-2.5 px-1.5">
        <span className="relative flex size-2 shrink-0 items-center justify-center">
          <span className="size-2 rounded-full bg-brand" />
        </span>
        <span className="font-normal tracking-[0.22em] text-foreground">
          {title}
        </span>
        {version ? (
          <span className="ml-auto rounded-md bg-muted px-1.5 py-0.5 font-dotmatrix text-[10px] text-muted-foreground">
            {version}
          </span>
        ) : null}
      </div>
      <p className="text-micro px-1.5 pt-1 pb-1">{subtitle}</p>
    </div>
  )
}

export { SidebarBrand }
