import { GENERATIVE_DOCS } from "./generativeDocsData"

/*
 * Per-component documentation content for the viewer pages.
 * Generic guidance is derived by category (mirrors the WHEN_TO_USE /
 * WHEN_NOT_TO_USE pattern in ComponentView); the CURATED_DOCS map below
 * overrides it for high-traffic components with real API tables read from
 * each component's source. getComponentDoc merges curated || generic.
 */

export interface ComponentDoc {
  whenToUse: string[]
  whenNotToUse: string[]
  api?: { prop: string; type: string; default?: string; description: string }[]
  keyboard?: { keys: string; action: string }[]
  a11y?: string[]
  motion?: string[]
  responsive?: string[]
  related?: string[]
}

/* Category defaults — WHEN_TO_USE / WHEN_NOT_TO_USE reused from ComponentView. */
const WHEN_TO_USE: Record<string, string[]> = {
  Core: ["Everyday product actions and labels.", "Compose primitives before reaching for a domain component."],
  Forms: ["Settings, auth, agent configuration and search.", "Pair with Field for label, hint and error handling."],
  Navigation: ["App structure: shells, menus, command palettes and panels.", "Keep one primary navigation pattern per surface."],
  Overlays: ["Focused decisions and contextual detail.", "Prefer popovers for quick looks; dialogs when the task blocks."],
  "Data display": ["Dashboards, tables and status readouts.", "Data text (IDs, values, timestamps) always in the mono face."],
  Conversation: ["Chat threads between people and agents.", "Compose Message + Bubble + actions instead of hand-rolling rows."],
  Composer: ["Prompt input is a system: tray, modes, model and send state.", "Keep the bar under ~72px tall on mobile."],
  Agents: ["Execution visibility: plans, tool calls, approvals and handoffs.", "Every run state should be honest — running, paused, blocked, done."],
  Developer: ["IDE surfaces: files, diffs, terminals and logs.", "Mono face for everything machine-generated."],
  Intelligence: ["What the agent knows, spends and retrieves.", "Scores are estimates — always show the number, not just a bar."],
  Generative: ["Agent-returned interfaces inside chat.", "Artifacts are versioned: label the revision."],
}

const WHEN_NOT_TO_USE: Record<string, string[]> = {
  Core: ["For domain workflows — use the Conversation, Composer or Agents families."],
  Forms: [
    "For one-off inline edits in a table — use a ghost input instead.",
    "Without a visible label — pair it with Field or Label.",
  ],
  Navigation: ["Inside cards and small panels — navigation belongs to the shell."],
  Overlays: ["For persistent content — overlays dismiss; put it in the layout."],
  "Data display": ["For interactive editing — tables are for reading; edit in place via forms."],
  Conversation: ["For system-to-user notices that are not part of the thread — use Banner."],
  Composer: ["For plain comments between people — a simple textarea is enough."],
  Agents: ["For decorative status — if nothing is executing, show a badge instead."],
  Developer: ["For marketing pages — code surfaces belong in product UI."],
  Intelligence: ["When the metric would not change a decision — skip the panel."],
  Generative: ["When a plain answer is clearer — generated UI is for interactive results."],
}

const GENERIC_A11Y: Record<string, string[]> = {
  Core: [
    "Every interactive element keeps a visible focus-visible ring (ring-3, ring/50) — never removed.",
    "Icon-only controls need an aria-label; status must never be conveyed by color alone.",
  ],
  Forms: [
    "Always associate a Label (or Field) with the control; errors use aria-invalid with a destructive ring, not color alone.",
    "Focus rings stay visible; placeholder text is never the only label.",
  ],
  Navigation: [
    "Landmarks and aria-current mark the active destination; menus and lists follow the ARIA authoring practices patterns.",
    "Keyboard order follows visual order; collapsed groups expose aria-expanded.",
  ],
  Overlays: [
    "Focus is trapped on open and returned to the trigger on close; Esc dismisses.",
    "The overlay is a solid bg-overlay surface — never blurred — and the popup is labelled by its title.",
  ],
  "Data display": [
    "IDs, timestamps and numbers use the mono (dotmatrix) face with tabular figures.",
    "Status is always paired with text — a dot or bar alone is not accessible.",
  ],
  Conversation: [
    "New messages should be announced politely (aria-live) without stealing focus.",
    "Avatars are aria-hidden decoration when the sender name is already text.",
  ],
  Composer: [
    "The textarea carries an aria-label; send state is disabled (not just dimmed) when empty.",
    "Focus-within lifts the whole surface so keyboard users can see where they are.",
  ],
  Agents: [
    "Run state is written out in text (running, paused, blocked, done) — never color alone.",
    "Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.",
  ],
  Developer: [
    "Machine output uses the mono face; logs expose role=\"log\" so assistive tech can follow streams.",
    "Decorative prompts and glyphs are aria-hidden; the text content stays readable.",
  ],
  Intelligence: [
    "Scores always show the number, not just a bar; meters expose their value as text.",
    "Trends pair color with an arrow or signed number so they read without color vision.",
  ],
  Generative: [
    "Generated content keeps a labelled container; interactive results announce their state in text.",
    "Version labels are real text, so a revision is never identified by position alone.",
  ],
}

const GENERIC_MOTION: Record<string, string[]> = {
  Core: [
    "Micro-interactions use ease-snappy (250ms); entrances use ease-smooth (550ms) — eased tweens only, never spring physics.",
    "prefers-reduced-motion collapses animation globally; new motion must not fight it.",
  ],
  Forms: [
    "Focus and hover transitions run at duration-micro with ease-snappy; invalid state swaps the ring, not the layout.",
    "No layout shift on state change — color and shadow only.",
  ],
  Navigation: [
    "Selection indicators glide with the layout duration (450ms, ease-smooth); hover shifts are a few pixels at most.",
    "Panels expand via grid-template-rows so content height animates without jumps.",
  ],
  Overlays: [
    "Popups enter with s02-pop-in (fade + 8px y-shift, no scale pop) and exit with s02-pop-out on a different curve.",
    "Overlays fade with s02-overlay-in/out; exits are always shorter than entrances.",
  ],
  "Data display": [
    "Row hovers and value changes transition colors at duration-micro; numbers never animate layout.",
    "Loading placeholders shimmer quietly — motion signals waiting, it never decorates.",
  ],
  Conversation: [
    "Messages enter with a short fade-up stagger; streaming text reveals incrementally with a live cursor.",
    "Scroll management animates to the newest message and respects reduced-motion settings.",
  ],
  Composer: [
    "The surface lifts its shadow on focus-within (200ms, ease-smooth); the textarea auto-grows to its content.",
    "Send / stop states cross-fade in the same control — the bar never changes size.",
  ],
  Agents: [
    "State morphs (pending → approved, running → complete) fade and shift a few pixels with ease-smooth.",
    "Spinners and breathing dots are the only continuous motion, and they stop when the state settles.",
  ],
  Developer: [
    "Streams append without animation; the cursor breathes at a slow, quiet rate.",
    "Auto-scroll follows new lines unless the user has scrolled away from the bottom.",
  ],
  Intelligence: [
    "Bars and meters animate width only, at the layout duration; values count or snap — never bounce.",
    "Live readouts update in place so the panel does not reflow while reading.",
  ],
  Generative: [
    "Artifacts enter once with ease-smooth; interactive widgets keep state changes to opacity and color.",
    "Playing / breathing states are slow alive cues, disabled under reduced-motion.",
  ],
}

const GENERIC_RESPONSIVE: Record<string, string[]> = {
  Core: ["Sizes are rem-based — raising the root font-size scales the whole component.", "Hit targets stay at least 24px (icon-xs) and grow with size variants."],
  Forms: ["Fields are w-full with min-w-0 so they shrink inside narrow panels instead of overflowing.", "Wrap in a Field with a max-width container on wide screens; the field itself stays fluid."],
  Navigation: ["Sidebars collapse to rails or drawers below md; the active-edge indicator survives the collapse.", "Menus and palettes cap their width to the viewport minus margins."],
  Overlays: ["Popups cap at max-w-[calc(100%-2rem)] and footers stack vertically on small screens.", "Sheets and drawers take the full edge on mobile instead of a floating card."],
  "Data display": ["Tables scroll horizontally inside their container; cells never wrap mid-value.", "Cards and stats stack in a single column below sm."],
  Conversation: ["Threads are max-w constrained for reading measure; bubbles shrink-wrap their content.", "The scroller keeps jump-to-end reachable on small screens."],
  Composer: ["The bar stays under ~72px tall on mobile; the textarea scrolls internally past 200px.", "Attachment trays wrap and scroll horizontally rather than pushing the bar taller."],
  Agents: ["Cards are w-full up to a max-w so they fit chat columns and rails alike.", "Action rows stay side-by-side and truncate long titles with ellipsis."],
  Developer: ["Code and log surfaces scroll horizontally / vertically inside their card — never the page.", "Long tokens wrap anywhere so paths and URLs stay readable on narrow screens."],
  Intelligence: ["Panels stack under their heading on mobile; meters keep their numeric readout.", "Charts resize with their container (aspect-video) instead of fixed pixel sizes."],
  Generative: ["Artifacts are w-full within the chat column; previews reload at the container width.", "Generated forms stack fields vertically on small screens."],
}

const GENERIC_KEYBOARD: Record<string, { keys: string; action: string }[]> = {
  Core: [
    { keys: "Tab", action: "Move focus to the control" },
    { keys: "Enter / Space", action: "Activate the focused control" },
  ],
  Forms: [
    { keys: "Tab", action: "Move between fields" },
    { keys: "↑ ↓", action: "Step values in numeric and list controls" },
  ],
  Navigation: [
    { keys: "Tab", action: "Move into the navigation region" },
    { keys: "↑ ↓ ← →", action: "Move between items where the pattern uses roving focus" },
  ],
  Overlays: [
    { keys: "Esc", action: "Dismiss the overlay and return focus to the trigger" },
    { keys: "Tab / Shift+Tab", action: "Cycle focus inside the popup (trap)" },
  ],
  "Data display": [{ keys: "Tab", action: "Move to interactive cells and controls" }],
  Conversation: [{ keys: "Tab", action: "Move between messages and their actions" }],
  Composer: [
    { keys: "Enter", action: "Send the prompt" },
    { keys: "Shift+Enter", action: "Insert a newline" },
  ],
  Agents: [{ keys: "Tab", action: "Reach decision actions (approve, deny, undo)" }],
  Developer: [{ keys: "Tab", action: "Move into the surface; content itself is read-only" }],
  Intelligence: [{ keys: "Tab", action: "Move between panel controls" }],
  Generative: [{ keys: "Tab", action: "Reach the artifact's controls" }],
}

const GENERIC_RELATED: Record<string, string[]> = {
  Core: ["button", "badge", "card"],
  Forms: ["input", "field", "select"],
  Navigation: ["tabs", "sidebar", "command"],
  Overlays: ["dialog", "popover", "tooltip"],
  "Data display": ["card", "table", "chart"],
  Conversation: ["message", "bubble", "streaming-text"],
  Composer: ["prompt-composer", "attachment-tray", "context-meter"],
  Agents: ["agent-card", "tool-call", "approval-card"],
  Developer: ["terminal", "code-block", "diff-viewer"],
  Intelligence: ["token-usage-chart", "confidence-indicator", "stat"],
  Generative: ["artifact", "chart-artifact", "ui-block-renderer"],
}

const GENERIC_API: ComponentDoc["api"] = [
  { prop: "className", type: "string", description: "Additional classes merged onto the root element." },
  { prop: "children", type: "ReactNode", description: "Content rendered inside the component." },
]

function genericFor(category: string): ComponentDoc {
  return {
    whenToUse: WHEN_TO_USE[category] ?? ["When the pattern matches the job this component was built for."],
    whenNotToUse: WHEN_NOT_TO_USE[category] ?? ["When a simpler existing primitive already covers the job."],
    api: GENERIC_API,
    keyboard: GENERIC_KEYBOARD[category],
    a11y: GENERIC_A11Y[category],
    motion: GENERIC_MOTION[category],
    responsive: GENERIC_RESPONSIVE[category],
    related: GENERIC_RELATED[category],
  }
}

/* Curated docs for high-traffic components. Props read from each source. */
const CURATED_DOCS: Record<string, Partial<ComponentDoc>> = {
  button: {
    whenToUse: [
      "Trigger an immediate action (save, submit, confirm) with six variants across four sizes.",
      "Use secondary for the default button row, ghost for quiet toolbar actions, and link inside prose.",
    ],
    whenNotToUse: [
      "For navigation to another page — use a link (the link variant still renders a button; prefer an anchor for routing).",
      "As a toggle — use Toggle; as a group of choices — use Toggle Group or Segmented Control.",
    ],
    api: [
      { prop: "variant", type: '"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"', default: '"default"', description: "Visual emphasis. destructive is monochrome muted — no red fill." },
      { prop: "size", type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"', default: '"default"', description: "Height and padding scale; icon sizes are square for icon-only buttons." },
      { prop: "disabled", type: "boolean", default: "false", description: "Native disabled state — pointer events off, 50% opacity, no hover scale." },
      { prop: "className", type: "string", description: "Additional classes merged onto the button." },
      { prop: "...props", type: "ButtonPrimitive.Props", description: "All native button props (onClick, type, aria-*, children) forwarded to Base UI." },
    ],
    keyboard: [
      { keys: "Tab", action: "Move focus onto the button (visible ring)" },
      { keys: "Enter / Space", action: "Activate the focused button" },
    ],
    a11y: [
      "focus-visible shows a ring-3 ring/50 outline; it is never removed.",
      "Icon-only buttons (size=\"icon\") must carry an aria-label — the icon is decorative.",
      "aria-invalid draws a destructive ring so an invalid form action reads without color alone.",
    ],
    motion: [
      "Hover scales to 1.015 and press to 0.985 over 200ms on the ease-spring tween curve; ghost and link skip the scale.",
      "Inline icons nudge 2px toward their edge on hover (inline-start / inline-end).",
      "The default variant sweeps a soft sheen across on hover (background-position, 600ms ease-smooth).",
    ],
    responsive: ["Buttons shrink-0 and never wrap their label; pair with flex-wrap on the parent for narrow rows."],
    related: ["split-button", "button-group", "toggle"],
  },

  input: {
    whenToUse: [
      "Single-line text entry in settings, auth, search and agent configuration forms.",
      "Pair with Field for label, hint and error wiring.",
    ],
    whenNotToUse: [
      "For multi-line text — use Textarea.",
      "For one-off inline table edits — a ghost input keeps the row quiet.",
    ],
    api: [
      { prop: "type", type: "string", default: '"text"', description: "Native input type (text, email, password, search, number, …)." },
      { prop: "value / defaultValue", type: "string", description: "Controlled or uncontrolled text value." },
      { prop: "placeholder", type: "string", description: "Placeholder shown one step quieter than body text." },
      { prop: "disabled", type: "boolean", default: "false", description: "Disables editing — 50% opacity, no pointer events." },
      { prop: "aria-invalid", type: "boolean", description: "Invalid state: destructive ring replaces the brand focus sweep." },
      { prop: "onChange", type: "(event) => void", description: "Native change handler, forwarded to Base UI Input." },
      { prop: "className", type: "string", description: "Additional classes merged onto the input." },
    ],
    keyboard: [
      { keys: "Tab", action: "Move focus into the field" },
      { keys: "Typing", action: "Edit text; caret uses the brand color" },
    ],
    a11y: [
      "Associate a Label or Field — the placeholder is never the only label.",
      "aria-invalid swaps the brand ring for a destructive ring and keeps the caret readable.",
      "Focus shows an inset brand ring with a soft outer halo (never a border box).",
    ],
    motion: [
      "On focus a brand→sky gradient sweeps the background (background-size 0%→100%, layout duration, ease-smooth).",
      "Background and shadow transition over 250ms (ease-snappy / ease-smooth); no layout shift.",
    ],
    responsive: ["w-full with min-w-0 — the field shrinks inside narrow panels instead of overflowing."],
    related: ["field", "label", "textarea"],
  },

  dialog: {
    whenToUse: [
      "A focused decision or form that blocks the page until answered.",
      "Confirmations, settings sheets and create flows that need a title, description and footer actions.",
    ],
    whenNotToUse: [
      "For a quick look at detail — use Popover; for a side panel that keeps context — use Sheet.",
      "For persistent content — dialogs dismiss; put lasting content in the layout.",
    ],
    api: [
      { prop: "open / defaultOpen", type: "boolean", description: "Controlled or initial open state on the Dialog root." },
      { prop: "onOpenChange", type: "(open) => void", description: "Called when the dialog opens or closes." },
      { prop: "showCloseButton (Content)", type: "boolean", default: "true", description: "Renders the ghost X close button in the top-right corner." },
      { prop: "showCloseButton (Footer)", type: "boolean", default: "false", description: "Renders an outline Close button inside the footer." },
      { prop: "className", type: "string", description: "Additional classes on the popup, header, footer or triggers." },
    ],
    keyboard: [
      { keys: "Esc", action: "Close the dialog and return focus to the trigger" },
      { keys: "Tab / Shift+Tab", action: "Cycle focus inside the popup (focus trap)" },
      { keys: "Enter / Space", action: "Open from the trigger; activate focused actions" },
    ],
    a11y: [
      "Base UI supplies role=\"dialog\", aria-modal, labelled-by (title) and described-by (description).",
      "Focus is trapped while open and restored to the trigger on close.",
      "The backdrop is a solid bg-overlay — never blurred — so nothing behind reads as available.",
    ],
    motion: [
      "Popup enters with s02-pop-in (fade + 8px y-shift, no scale pop) on the ease-spring curve; exits with s02-pop-out.",
      "The overlay fades with s02-overlay-in/out at the exit duration.",
      "Reduced-motion users get the global collapsed transitions from the theme.",
    ],
    responsive: [
      "Popup caps at max-w-[calc(100%-2rem)] and sm:max-w-sm — always inside the viewport with margin.",
      "Footer actions stack in reverse column on mobile, then row-align right at sm.",
    ],
    related: ["alert-dialog", "sheet", "popover"],
  },

  select: {
    whenToUse: [
      "Choosing one value from a bounded list — settings, filters and form fields under ~15 options.",
      "Grouped options with labels, separators and scroll buttons for long lists.",
    ],
    whenNotToUse: [
      "For a searchable long list — use Combobox; for just two states — use Switch or Toggle.",
      "When the platform picker matters (native mobile wheels) — use Native Select.",
    ],
    api: [
      { prop: "value / defaultValue", type: "string", description: "Selected value on the Select root (Base UI)." },
      { prop: "onValueChange", type: "(value) => void", description: "Called with the new value when an item is chosen." },
      { prop: "disabled", type: "boolean", default: "false", description: "Disables the trigger — 50% opacity, not-allowed cursor." },
      { prop: "size (Trigger)", type: '"sm" | "default"', default: '"default"', description: "Trigger height: h-8 for sm, h-9 for default." },
      { prop: "side / sideOffset / align", type: '"bottom" | … / number / "start" | …', default: '"bottom" / 6 / "start"', description: "Popup placement relative to the trigger." },
      { prop: "loading / loadingText", type: "boolean / string", default: 'false / "Loading…"', description: "Shows a spinner row at the top of the popup; sets aria-busy." },
    ],
    keyboard: [
      { keys: "Space / Enter / ↓", action: "Open the listbox" },
      { keys: "↑ ↓", action: "Move the highlighted option" },
      { keys: "Home / End", action: "Jump to first / last option" },
      { keys: "Enter", action: "Select the highlighted option and close" },
      { keys: "Esc", action: "Close without selecting" },
    ],
    a11y: [
      "Listbox semantics from Base UI: the trigger exposes aria-expanded / haspopup and options carry aria-selected.",
      "A visible Label (or Field) names the control; the placeholder value uses data-placeholder styling, not a real label.",
      "The check indicator is aria-hidden decoration — selection is conveyed by aria-selected, not the icon alone.",
    ],
    motion: [
      "Popup enters/exits with s02-menu-in / s02-menu-out; the chevron rotates 180° over 200ms ease-snappy.",
      "The highlighted item translates 2px and fills at 150ms ease-snappy; the check pops in on selection.",
    ],
    responsive: ["Popup width follows the anchor (--anchor-width, min 9rem) and caps height to the available space with scroll arrows."],
    related: ["combobox", "native-select", "multi-select"],
  },

  combobox: {
    whenToUse: [
      "Type-to-filter single selection from a longer list — frameworks, models, assignees.",
      "Items can be bare strings or { value, label, group } objects; grouped items render labelled blocks.",
    ],
    whenNotToUse: [
      "For a short fixed list with no typing — use Select.",
      "For multiple selections — use Multi Select.",
    ],
    api: [
      { prop: "items", type: "ReadonlyArray<string | ComboboxItemOption>", description: "Required. Options as strings or objects with value, label and optional group." },
      { prop: "value / defaultValue", type: "string | null", description: "Selected item id (the object's value, not its label)." },
      { prop: "onValueChange", type: "(value: string | null) => void", description: "Called with the chosen id, or null when cleared." },
      { prop: "placeholder", type: "string", default: '"Search…"', description: "Input placeholder." },
      { prop: "emptyText", type: "string", default: '"No results found."', description: "Empty-state text when filtering matches nothing." },
      { prop: "loading / loadingText", type: "boolean / string", default: 'false / "Loading…"', description: "Spinner row at the top of the popup; sets aria-busy on the group." },
      { prop: "disabled", type: "boolean", default: "false", description: "Disables the whole control at 50% opacity." },
      { prop: "open / inputValue (+ defaults, on*Change)", type: "boolean / string", description: "Controlled popup open state and input text." },
    ],
    keyboard: [
      { keys: "↑ ↓", action: "Move the highlighted option" },
      { keys: "Enter", action: "Select the highlighted option" },
      { keys: "Esc", action: "Close the popup" },
      { keys: "Tab", action: "Commit / close and move focus onward" },
    ],
    a11y: [
      "Combobox semantics from Base UI: aria-expanded, autocomplete and aria-activedescendant track the highlight.",
      "Clear (\"Clear\") and open-list (\"Open list\") buttons carry aria-labels; loading sets aria-busy.",
      "onValueChange always receives the item id while the input shows the human label.",
    ],
    motion: [
      "Popup enters with s02-menu-in; the group fill and ring transition over 200ms ease-snappy.",
      "Highlighted items fill with bg-muted — no movement, so typing never chases a sliding list.",
    ],
    responsive: ["Control is w-full up to max-w-xs; the popup follows the anchor width (min 10rem, max height 16rem with scroll)."],
    related: ["command", "select", "multi-select"],
  },

  tabs: {
    whenToUse: [
      "Switching between peer panels of equal weight — settings sections, detail views, preview/code.",
      "Use the line variant for document-like tabs and the default (pill) variant inside raised surfaces.",
    ],
    whenNotToUse: [
      "For navigation between pages — use Sidebar, Breadcrumb or Pagination.",
      "For a binary settings toggle — use Switch; for 2–4 view modes — consider Segmented Control.",
    ],
    api: [
      { prop: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Layout direction; drives arrow-key behavior and list stacking." },
      { prop: "value / defaultValue", type: "string", description: "Active tab value (controlled or initial)." },
      { prop: "onValueChange", type: "(value, details) => void", description: "Called when the active tab changes." },
      { prop: "variant (TabsList)", type: '"default" | "line"', default: '"default"', description: "Pill surface vs. underline tabs." },
      { prop: "value (TabsTrigger)", type: "string", description: "Matches the TabsContent with the same value." },
      { prop: "disabled (TabsTrigger)", type: "boolean", default: "false", description: "Disabled tab — 50% opacity, skipped by arrow keys." },
    ],
    keyboard: [
      { keys: "← → (horizontal) / ↑ ↓ (vertical)", action: "Move between tabs, activating as you go" },
      { keys: "Home / End", action: "Jump to the first / last tab" },
      { keys: "Tab", action: "Move focus into the tab list, then to the panel" },
    ],
    a11y: [
      "Base UI roles: tablist on the list, tab on triggers (aria-selected), tabpanel on content (aria-labelledby).",
      "Focus-visible draws a ring inside the pill or around the line tab — never removed.",
      "Disabled tabs use aria-disabled and leave the tab order via roving tabindex.",
    ],
    motion: [
      "The active pill / line glides between tabs via a shared layoutId span on the ease-spring tween curve (no physics loop).",
      "With prefers-reduced-motion the indicator renders statically instead of gliding.",
    ],
    responsive: ["Horizontal lists are w-fit; vertical lists stretch full-width with start-aligned triggers."],
    related: ["segmented-control", "accordion", "collapsible"],
  },

  card: {
    whenToUse: [
      "A composed surface with header, content, footer and action slots for one grouped unit of content.",
      "Dashboards, settings panels and detail summaries that lift subtly on hover.",
    ],
    whenNotToUse: [
      "For page layout — use spacing and sections before reaching for boxes.",
      "For interactive rows inside chat — use the Conversation or Agents families.",
    ],
    api: [
      { prop: "size", type: '"default" | "sm"', default: '"default"', description: "Card spacing scale: --card-spacing steps 4 → 3 for sm." },
      { prop: "className", type: "string", description: "Additional classes merged onto the root." },
      { prop: "onMouseMove", type: "(event) => void", description: "Still called, in addition to the internal spotlight tracking." },
      { prop: "CardHeader / Title / Description / Action / Content / Footer", type: "div slots", description: "Compose inside Card; Action parks top-right, Footer fills muted." },
    ],
    keyboard: [{ keys: "Tab", action: "Cards are not focusable — Tab reaches their interactive children" }],
    a11y: [
      "Card is a plain div — give real headings (h2/h3) inside CardTitle's parent when the card heads a section.",
      "The hover spotlight is aria-hidden decoration; content order is DOM order.",
    ],
    motion: [
      "Hover lifts -2px and deepens to the modal shadow over the layout duration (ease-smooth, motion-safe only).",
      "A radial brand spotlight (7%) follows the pointer via --card-mx / --card-my.",
    ],
    responsive: ["Padding follows the --card-spacing token so sm cards stay compact in dense grids; first/last images round to the card corners."],
    related: ["badge", "skeleton", "widget-card"],
  },

  table: {
    whenToUse: [
      "Read-only structured data: rows with header, body, footer and an accessible caption.",
      "Compose the primitives (Table, Header, Body, Row, Head, Cell, Caption) around your own data layer.",
    ],
    whenNotToUse: [
      "For inline editing — edit in a form; tables here are for reading.",
      "For sorting / filtering / pagination behavior — use Data Table, which composes these primitives.",
    ],
    api: [
      { prop: "Table", type: 'React.ComponentProps<"table">', description: "Wraps the table in an overflow-x-auto container; caption-bottom, text-sm." },
      { prop: "TableHeader / Body / Footer", type: 'thead / tbody / tfoot props', description: "Native section elements; the body drops the last row's divider." },
      { prop: "TableRow", type: 'React.ComponentProps<"tr">', description: "Hover fill; data-state=\"selected\" tints brand/10." },
      { prop: "TableHead / TableCell", type: 'th / td props', description: "Head is a micro uppercase label; cells use tabular numbers." },
      { prop: "TableCaption", type: 'React.ComponentProps<"caption">', description: "Accessible caption rendered below the table." },
      { prop: "className", type: "string", description: "Additional classes on any primitive." },
    ],
    keyboard: [{ keys: "Tab", action: "Move to interactive elements inside cells (checkboxes, row actions)" }],
    a11y: [
      "Native table semantics throughout — use th with scope in markup for header association.",
      "Selected rows are marked with data-state and should also expose aria-selected on the row control.",
      "Numbers use tabular figures so columns stay aligned for scanning with assistive tech.",
    ],
    motion: [
      "Row hover transitions background over 200ms ease-snappy; selected rows hold a steady brand tint.",
      "No entrance animation — data tables should feel instant, not choreographed.",
    ],
    responsive: ["The container scrolls horizontally on narrow screens; cells are whitespace-nowrap so values never break mid-token."],
    related: ["data-table", "list", "pagination"],
  },

  chart: {
    whenToUse: [
      "Any Recharts chart that must follow the token system — wrap it in ChartContainer with a ChartConfig.",
      "Themed tooltips and legends via ChartTooltipContent / ChartLegendContent.",
    ],
    whenNotToUse: [
      "For a single KPI number — use Stat or Metric Card.",
      "For data that must be fully screen-reader operable — pair the chart with a Table of the same values.",
    ],
    api: [
      { prop: "config", type: "ChartConfig", description: "Required. Per-series label, icon and color (or per-theme colors)." },
      { prop: "id", type: "string", description: "Stable chart id used to scope the generated CSS variables." },
      { prop: "initialDimension", type: "{ width: number; height: number }", default: "{ width: 320, height: 200 }", description: "Size used before the ResponsiveContainer measures." },
      { prop: "indicator (TooltipContent)", type: '"line" | "dot" | "dashed"', default: '"dot"', description: "Tooltip series marker style." },
      { prop: "hideLabel / hideIndicator", type: "boolean", default: "false", description: "Suppress the tooltip label or the series indicators." },
      { prop: "labelFormatter / formatter", type: "(value, payload) => ReactNode", description: "Format the tooltip label and values." },
      { prop: "nameKey / labelKey", type: "string", description: "Keys used to look up labels in the config." },
      { prop: "hideIcon / verticalAlign (Legend)", type: "boolean / \"top\" | \"bottom\"", default: 'false / "bottom"', description: "Legend icon visibility and placement." },
    ],
    keyboard: [
      { keys: "Tab", action: "Reach chart controls (legend items, toggles) around the chart" },
      { keys: "Hover / focus", action: "Recharts tooltip follows the pointer over data points" },
    ],
    a11y: [
      "Axis, grid and cursor colors are token-driven (border, muted) so charts stay legible in both themes.",
      "Tooltip values render in mono tabular numbers; the tooltip is a popover surface with the modal shadow.",
      "Always pair narrative-critical charts with the same numbers in text or a table.",
    ],
    motion: [
      "Tooltips enter with s02-pop-in; indicator swatches scale on hover over 200ms ease-spring curve.",
      "Recharts draws series once on mount — no looping or bouncing data animation.",
    ],
    responsive: ["ChartContainer is aspect-video with a ResponsiveContainer child, so the chart fills any card width."],
    related: ["stat", "progress", "token-usage-chart"],
  },

  "approval-card": {
    whenToUse: [
      "An agent action that needs an explicit human yes/no before it runs — commands, writes, sends.",
      "Risk is labelled (low / medium / high); high risk tints rose, medium amber, low stays quiet.",
    ],
    whenNotToUse: [
      "For a blocking modal decision — use Alert Dialog; for chat questions — use Decision Card.",
      "For passive status — show a Badge; approvals are for moments that need a human.",
    ],
    api: [
      { prop: "title", type: "string", description: "Required. What is being asked (e.g. Deploy to production)." },
      { prop: "description", type: "string", description: "Supporting detail under the title." },
      { prop: "command", type: "string", description: "Optional shell command rendered in a mono block." },
      { prop: "risk", type: '"low" | "medium" | "high"', default: '"medium"', description: "Risk badge tone and label." },
      { prop: "onApprove / onDeny", type: "() => void", description: "Called when the operator decides." },
      { prop: "onUndo", type: "() => void", description: "Called when the decision is undone back to pending." },
      { prop: "className", type: "string", description: "Additional classes on the root." },
    ],
    keyboard: [
      { keys: "Tab", action: "Reach Deny, then Approve (decision order is deliberate)" },
      { keys: "Enter / Space", action: "Decide; after deciding, Tab reaches Undo" },
    ],
    a11y: [
      "Decision and undo are real buttons; the settled state reads \"Approved · {title}\" in text, not color alone.",
      "The risk badge is mono text (LOW RISK …) so tone is never the only signal.",
    ],
    motion: [
      "Pending ↔ decided cross-fades with AnimatePresence (mode=\"wait\", ease-smooth 0.25s, 6px y-shift, height auto).",
      "The card layout-morphs so surrounding messages do not jump when it settles.",
    ],
    responsive: ["w-full up to max-w-md; the settled row truncates the title and keeps Undo reachable."],
    related: ["permission-request", "decision-card", "tool-call"],
  },

  "tool-call": {
    whenToUse: [
      "One invocation in an agent run: name, status, duration, arguments and result.",
      "Collapsible so a long run stays scannable — expand only the call you are debugging.",
    ],
    whenNotToUse: [
      "For the finished output alone — use Tool Result Card; for approvals — use Approval Card.",
      "For user-facing chat content — tool calls are execution detail, not prose.",
    ],
    api: [
      { prop: "name", type: "string", description: "Required. Tool name in the mono face (e.g. \"search_web\")." },
      { prop: "status", type: '"running" | "complete" | "error" | "pending"', default: '"complete"', description: "Glyph (spinner / check / octagon / dot) plus an uppercase status word." },
      { prop: "duration", type: "string", description: "Elapsed time in mono next to the name (e.g. \"1.2s\")." },
      { prop: "args / result", type: "string", description: "Arguments and output rendered in mono blocks; error results tint rose." },
      { prop: "defaultOpen", type: "boolean", default: "false", description: "Start expanded." },
      { prop: "className", type: "string", description: "Additional classes on the root." },
    ],
    keyboard: [
      { keys: "Tab", action: "Focus the trigger (visible ring)" },
      { keys: "Enter / Space", action: "Expand or collapse arguments and result" },
    ],
    a11y: [
      "Collapsible trigger exposes aria-expanded / aria-controls via Base UI.",
      "Status is always a word (RUNNING / COMPLETE / ERROR), never just the glyph's color.",
      "Arguments and results are plain text in mono blocks — copy-friendly and screen-reader readable.",
    ],
    motion: [
      "Content height animates over the layout duration (ease-smooth); the chevron rotates 180° over 300ms.",
      "The complete check pops in (s02-check-pop); running shows the quiet spinner.",
    ],
    responsive: ["w-full up to max-w-md; argument/result blocks scroll horizontally instead of stretching the column."],
    related: ["tool-result-card", "agent-activity-stream", "approval-card"],
  },

  "prompt-composer": {
    whenToUse: [
      "The agent prompt bar as a system: auto-resizing textarea, attachment tray, mode/model slots and send/stop.",
      "Compose leftActions (modes, attach), rightActions (model, mic) and footer (context meter) around the core.",
    ],
    whenNotToUse: [
      "For plain comments between people — a simple Textarea is enough.",
      "For forms — use Input + Field; the composer is a single-purpose prompt surface.",
    ],
    api: [
      { prop: "value / defaultValue", type: "string", default: '""', description: "Controlled or initial prompt text." },
      { prop: "onValueChange", type: "(value: string) => void", description: "Called on every edit (and cleared after submit)." },
      { prop: "onSubmit", type: "(value: string) => void", description: "Called with the trimmed prompt on Enter or send." },
      { prop: "placeholder", type: "string", default: '"Message the agent…"', description: "Textarea placeholder." },
      { prop: "streaming / onStop", type: "boolean / () => void", default: "false", description: "While streaming, the send button becomes stop and submit is blocked." },
      { prop: "attachments / leftActions / rightActions / footer", type: "ReactNode", description: "Slots: tray above the textarea, actions beside the send button, mono footer line." },
    ],
    keyboard: [
      { keys: "Enter", action: "Submit the prompt (blocked while streaming or empty)" },
      { keys: "Shift+Enter", action: "Insert a newline" },
      { keys: "Tab", action: "Reach slot controls (attach, model, mic, send)" },
    ],
    a11y: [
      "The textarea carries aria-label=\"Prompt\"; send is disabled (not just dimmed) when empty.",
      "Focus-within rings the whole surface with a soft brand halo so keyboard users keep their place.",
      "Streaming swaps send for stop in the same control — one obvious action at a time.",
    ],
    motion: [
      "The textarea auto-grows with its content (scrollHeight, capped at 200px) and scrolls internally beyond that.",
      "Focus lifts the card shadow with a brand halo over 200ms ease-smooth.",
    ],
    responsive: ["w-full rounded-2xl card; keep the whole bar under ~72px tall on mobile by trimming footer/slots."],
    related: ["attachment-tray", "model-selector", "send-button"],
  },

  terminal: {
    whenToUse: [
      "Grouped command / output / error lines in a window card with prompt, branch and exit code.",
      "Build logs, shell sessions and agent-executed commands that need a faithful, forced-dark surface.",
    ],
    whenNotToUse: [
      "For editable code — use Code Editor / Code Block; for filtered streams — use Log Viewer.",
      "On marketing pages — terminal surfaces belong in product UI.",
    ],
    api: [
      { prop: "lines", type: "TerminalLine[]", description: "Required. { type: \"command\" | \"output\" | \"error\", text } per line." },
      { prop: "title", type: "string", default: '"Terminal"', description: "Window title; also the log's aria-label." },
      { prop: "user / host / cwd", type: "string", default: '"jenit" / "kumi" / "~/grid"', description: "Prompt prefix rendered before each command (aria-hidden)." },
      { prop: "branch", type: "string", default: '"main"', description: "Footer branch chip." },
      { prop: "tab", type: "string", description: "Tab label; derived from the title's suffix or \"zsh\" when omitted." },
      { prop: "exitCode", type: "number", description: "Footer exit code; derived as 1 if any line is an error, else 0." },
      { prop: "showCursor", type: "boolean", default: "true", description: "Shows the breathing cursor prompt at the end." },
    ],
    keyboard: [{ keys: "Tab", action: "The surface is read-only — Tab moves past it; the body scrolls with the pointer or scroll keys" }],
    a11y: [
      "Lines render in role=\"log\" with aria-label from the title, so streamed output can be followed.",
      "Prompt prefixes, traffic dots and the cursor are aria-hidden; errors tint rose and also read \"EXIT 1\" in the footer.",
      "The forced-dark surface (#0B0B0D, the one allowed hardcode) remaps semantic tokens for legibility.",
    ],
    motion: [
      "The body auto-scrolls to the newest line whenever lines change.",
      "The cursor breathes slowly (s02-breathe) — the only continuous motion on the surface.",
    ],
    responsive: ["w-full up to max-w-xl; body caps at max-h-64 with a thin scrollbar and long tokens wrap anywhere."],
    related: ["log-viewer", "code-block", "diff-viewer"],
  },

  "agent-card": {
    whenToUse: [
      "One agent's identity, status, current task and progress — roster lists and run headers.",
      "Status is honest (online, running, paused, error…) and progress shows only when there is a number.",
    ],
    whenNotToUse: [
      "For decorative status with nothing executing — show a Badge or Status Indicator alone.",
      "For controls — agent cards display state; put pause/cancel in Execution Controls.",
    ],
    api: [
      { prop: "name", type: "string", description: "Required. Agent name; initials avatar derives from the first two words." },
      { prop: "role", type: "string", description: "Quiet subtitle under the name (e.g. \"Researcher\")." },
      { prop: "status", type: "Status", default: '"idle"', description: "online | busy | running | idle | offline | paused | error | complete — dot plus label." },
      { prop: "task", type: "string", description: "Current task line under the header." },
      { prop: "progress", type: "number (0–100)", description: "Renders the Progress bar only when provided." },
      { prop: "meta", type: "string", description: "Mono footnote (tokens, elapsed, run id)." },
      { prop: "className", type: "string", description: "Additional classes on the root." },
    ],
    keyboard: [{ keys: "Tab", action: "Display-only card — Tab reaches actions you compose around it" }],
    a11y: [
      "StatusIndicator carries role=\"status\" with a text label, so state never reads by dot color alone.",
      "The initials tile is aria-hidden decoration (the name is already text); name and role truncate with ellipsis.",
      "Progress uses the Progress primitive's progressbar semantics when shown.",
    ],
    motion: [
      "Hover lifts -2px and deepens to the modal shadow over 200ms ease-snappy.",
      "Running / busy dots breathe via StatusIndicator; everything else is still.",
    ],
    responsive: ["w-full up to max-w-sm; name, role and task truncate so long values never stretch the card."],
    related: ["agent-roster", "task-checklist", "status-indicator"],
  },
  "node-canvas": {
    whenToUse: [
      "Building an n8n-style interactive graph viewer or visual automation pipeline editor.",
      "Inspecting multi-branch agent topologies with live topological playback, parameter editing, and port wiring.",
    ],
    whenNotToUse: [
      "Linear checklists where pan/zoom spatial positioning adds noise — use AgentPlan or AgentTrail.",
      "Simple org hierarchies — use AgentOrgChart or AgentTree.",
    ],
    api: [
      { prop: "nodes / defaultNodes", type: "NodeCanvasNode[]", default: "[]", description: "Controlled or initial nodes with world coordinates, kind, status, and ports." },
      { prop: "edges / defaultEdges", type: "NodeCanvasEdge[]", default: "[]", description: "Controlled or initial directed port-to-port Bezier connections." },
      { prop: "selectedNodeId", type: "string | null", description: "Controlled selected node ID for external inspector sync." },
      { prop: "onExecute", type: "(nodes, edges) => void", description: "Triggered when clicking Execute; plays topological wave execution." },
      { prop: "readOnly", type: "boolean", default: "false", description: "Disables node dragging, port wiring, node creation, and inline label edits." },
      { prop: "showControls / showMinimap / showInspector", type: "boolean", default: "true", description: "Toggle the zoom/add-node HUD, radar minimap, and right-hand inspector drawer." },
      { prop: "height", type: "number", default: "540", description: "Viewport canvas height in pixels." },
    ],
    keyboard: [
      { keys: "Arrow keys (+Shift)", action: "Nudge the selected node by 16px (or 32px with Shift)" },
      { keys: "Delete / Backspace", action: "Remove the selected node or edge connection" },
      { keys: "Escape", action: "Cancel active port wiring or clear edge/menu focus" },
    ],
    a11y: [
      "Every node exposes button semantics with kind label and focus-visible ring.",
      "Input and output ports are focusable buttons with descriptive source/target aria-labels.",
      "Prefers-reduced-motion settles topological execution instantly without animated dots.",
    ],
    motion: [
      "Topological execution pulses travel along SVG Bezier paths via SMIL animateMotion and ease-snappy card rings.",
      "Zoom, fit-to-view, and drawer transitions use pure tween curves with zero spring physics.",
    ],
    responsive: [
      "Splits horizontally (canvas + 272px inspector) on desktop and collapses to a stacked drawer below 1024px.",
      "Touch dragging pans the grid or repositions nodes cleanly via pointer capture.",
    ],
    related: ["agent-graph", "handoff-swimlanes", "agent-branches", "agent-state-machine"],
  },
  "lattice-loader": {
    whenToUse: [
      "Agent thinking, streaming synthesis, or multi-step tool waits needing geometric structure.",
      "Compact inline indicators alongside labels in headers or status bars.",
    ],
    whenNotToUse: ["Determinate progress with a known percentage — use Progress or RadialProgress."],
    api: [
      { prop: "grid", type: "3 | 4 | 5", default: "3", description: "Matrix dimension (3x3, 4x4, or 5x5 dot grid)." },
      { prop: "pattern", type: '"diagonal" | "wave" | "spiral" | "ripple" | "snake" | "corners" | "pulse"', default: '"diagonal"', description: "Mathematical phase choreography function." },
      { prop: "tone", type: '"mono" | "sky" | "emerald" | "amber" | "violet" | "spectrum"', default: '"sky"', description: "Dot matrix color tone." },
      { prop: "shape", type: '"circle" | "rounded" | "square"', default: '"rounded"', description: "Cell dot shape." },
      { prop: "speed", type: '"slow" | "normal" | "fast"', default: '"normal"', description: "Cycle speed preset." },
    ],
    a11y: [
      "Carries role=\"status\" and describes active label when provided.",
      "Collapses continuous pulse animation cleanly under prefers-reduced-motion: reduce.",
    ],
    related: ["spinner", "thinking-state", "status-indicator", "agent-ui"],
  },
  ...GENERATIVE_DOCS,
}

const FALLBACK: ComponentDoc = {
  whenToUse: ["When the pattern matches the job this component was built for."],
  whenNotToUse: ["When a simpler existing primitive already covers the job."],
  api: GENERIC_API,
  a11y: GENERIC_A11Y.Core,
  motion: GENERIC_MOTION.Core,
  responsive: GENERIC_RESPONSIVE.Core,
  related: GENERIC_RELATED.Core,
}

/** Merge curated docs for a slug over the generic defaults for its category. */
export function getComponentDoc(slug: string, category?: string): ComponentDoc {
  const generic = category ? genericFor(category) : FALLBACK
  const curated = slug ? CURATED_DOCS[slug] : undefined
  if (!curated) return generic
  return {
    whenToUse: curated.whenToUse ?? generic.whenToUse,
    whenNotToUse: curated.whenNotToUse ?? generic.whenNotToUse,
    api: curated.api ?? generic.api,
    keyboard: curated.keyboard ?? generic.keyboard,
    a11y: curated.a11y ?? generic.a11y,
    motion: curated.motion ?? generic.motion,
    responsive: curated.responsive ?? generic.responsive,
    related: curated.related ?? generic.related,
  }
}
