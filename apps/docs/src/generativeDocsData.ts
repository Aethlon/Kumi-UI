import type { ComponentDoc } from "./componentDocsData"

/**
 * Curated API & usage documentation for all 73 Generative studio, media,
 * canvas, and page-block components in `@kumi/ui`.
 */
export const GENERATIVE_DOCS: Record<string, Partial<ComponentDoc>> = {
  "ai-form-builder": {
    "whenToUse": [
      "Seed `initialFields` and `suggestedFields` with plain-language labels — they become control labels.",
      "Handle `onFieldsChange` to persist the built form."
    ],
    "whenNotToUse": [
      "Don't use it as a schema store: it renders one builder session from internal state; persist via `onFieldsChange`.",
      "Don't nest it inside another card with its own heavy shadow — the matte hairline shell is the surface."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Form title in the header",
        "default": "\"New form\""
      },
      {
        "prop": "description",
        "type": "string",
        "description": "Supporting copy under the title"
      },
      {
        "prop": "initialFields",
        "type": "AiFormBuilderFieldDraft[]",
        "description": "Fields seeded into internal state",
        "default": "one text field"
      },
      {
        "prop": "suggestedFields",
        "type": "AiFormBuilderFieldDraft[]",
        "description": "Fields appended by the generate button",
        "default": "contact-form set"
      },
      {
        "prop": "generateLabel",
        "type": "string",
        "description": "Generate button label",
        "default": "\"Generate fields\""
      },
      {
        "prop": "submitLabel",
        "type": "string",
        "description": "Preview submit button label",
        "default": "\"Submit\""
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables palette, generate, remove, and preview controls",
        "default": "false"
      },
      {
        "prop": "onFieldsChange",
        "type": "(fields: AiFormBuilderField[]) => void",
        "description": "Called after add, remove, or generate"
      },
      {
        "prop": "onSubmit",
        "type": "(values: Record<string, string \\",
        "description": "—",
        "default": "boolean>) => void"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes"
      }
    ],
    "a11y": [
      "Every preview control has a visible label: inputs use `htmlFor`, selects and switches use `aria-labelledby` pointing at their row label.",
      "Palette and generate controls are real buttons with visible text; remove buttons are icon-only and carry `aria-label=\"Remove …\"`.",
      "The field count is real text in a dotmatrix badge (`aria-live=\"polite\"`), never conveyed by color alone.",
      "Focus-visible rings come from the composed primitives and are never removed."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "artboard": {
    "whenToUse": [
      "Framing canvas scenes, design frames, or masks with live zoom and ruler coordinates.",
      "Situating interactive drawing or layout overlays in a bounded stage."
    ],
    "whenNotToUse": [
      "For fixed 16:9 video or static hero cards — use CanvasFrame or EmbedBlock."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Header label",
        "default": "\"Artboard\""
      },
      {
        "prop": "dimensions",
        "type": "string",
        "description": "Frame size label (mono)",
        "default": "\"1920 × 1080\""
      },
      {
        "prop": "rulers",
        "type": "boolean",
        "description": "Show tick rulers",
        "default": "true"
      },
      {
        "prop": "zoom / defaultZoom",
        "type": "number",
        "description": "Zoom percent, steps 25–400",
        "default": "100"
      },
      {
        "prop": "onZoomChange",
        "type": "(zoom) => void",
        "description": "Fired on zoom change"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Scene inside the canvas",
        "default": "placeholder"
      }
    ],
    "a11y": [
      "Rulers are decorative (`aria-hidden`); the canvas carries the dimensions as text.",
      "Zoom buttons are labelled icon buttons; the percent readout is `aria-live`, and the canvas width transitions with an eased tween that collapses under reduced motion."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "canvas-frame",
      "mask-editor",
      "inpaint-canvas"
    ]
  },
  "aspect-picker": {
    "whenToUse": [
      "Letting users choose generation dimensions visually by proportion before dispatch.",
      "Pairing ratio choices alongside model, steps, and seed controls."
    ],
    "whenNotToUse": [
      "When ratios are fixed by the model — display a static Badge instead."
    ],
    "api": [
      {
        "prop": "options",
        "type": "AspectPickerOption[]",
        "description": "Aspect options (id, label, width, height, description?)",
        "default": "DEFAULT_ASPECT_OPTIONS"
      },
      {
        "prop": "value",
        "type": "string",
        "description": "Controlled selected aspect id"
      },
      {
        "prop": "defaultValue",
        "type": "string",
        "description": "Initial selected aspect id when uncontrolled",
        "default": "\"1:1\""
      },
      {
        "prop": "onValueChange",
        "type": "(id: string) => void",
        "description": "Fires when a ratio card is selected"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables all ratio options",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes merged on the radiogroup root"
      }
    ],
    "a11y": [
      "Exposes `role=\"radiogroup\"` with individual `role=\"radio\"` tiles and `aria-checked` state.",
      "Supports `ArrowRight` / `ArrowLeft` / `Home` / `End` focus movement cleanly with `focus-visible:ring-3 focus-visible:ring-ring/50`.",
      "Active state uses semantic `--brand` border hairline plus label highlight — never color alone."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "canvas-frame",
      "steps-slider",
      "guidance-slider"
    ]
  },
  "asset-card": {
    "whenToUse": [
      "Pass `size`/`dimensions` so the dotmatrix meta line stays informative."
    ],
    "whenNotToUse": [
      "Don't use for playback — use `media-card` or `video-card` when a play affordance is required."
    ],
    "api": [
      {
        "prop": "asset",
        "type": "AssetItem",
        "description": "{ id, name, kind, src?, size?, dimensions?, duration?, modified? }"
      },
      {
        "prop": "selected",
        "type": "boolean",
        "description": "Brand ring + checked checkbox state",
        "default": "false"
      },
      {
        "prop": "onToggleSelect",
        "type": "(asset, selected) => void",
        "description": "Rendered as the checkbox; omit for a read-only card"
      },
      {
        "prop": "onPreview / onDownload / onDelete",
        "type": "(asset) => void",
        "description": "Icon actions; each renders only when its handler is given"
      },
      {
        "prop": "variant",
        "type": "default \\",
        "description": "default",
        "default": "quiet"
      },
      {
        "prop": "size",
        "type": "sm \\",
        "description": "default",
        "default": "default"
      }
    ],
    "a11y": [
      "Icon-only actions carry `aria-label`s naming the asset; the checkbox is labelled `Select <name>`.",
      "Selection is never colour alone: the checkbox check plus a visually-hidden \"(selected)\" suffix announce it.",
      "Thumbnails are decorative (`alt=\"\"`); the asset name beside them is the readable label.",
      "A missing or unloadable `src` falls back to a `bg-muted` thumb with the kind glyph, so the card never renders a broken image."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "asset-grid": {
    "whenToUse": [
      "Keep `assets` stable and control `selectedIds` when a parent (e.g. a picker footer) also needs the count."
    ],
    "whenNotToUse": [
      "Don't nest grids inside cards — the grid owns its own surface rhythm."
    ],
    "api": [
      {
        "prop": "assets",
        "type": "AssetItem[]",
        "description": "Assets to render (see asset-card)"
      },
      {
        "prop": "selectedIds / defaultSelectedIds",
        "type": "string[]",
        "description": "Controlled or seed selection",
        "default": "[]"
      },
      {
        "prop": "onSelectionChange",
        "type": "(ids) => void",
        "description": "Fired on every toggle, select-all and clear"
      },
      {
        "prop": "onPreview / onDownload / onDelete",
        "type": "(asset) => void",
        "description": "Forwarded to each card"
      },
      {
        "prop": "title",
        "type": "string",
        "description": "Optional header title"
      },
      {
        "prop": "emptyTitle / emptyDescription",
        "type": "string",
        "description": "Empty-state copy",
        "default": "No assets yet"
      },
      {
        "prop": "size",
        "type": "sm \\",
        "description": "lg",
        "default": "default \\"
      }
    ],
    "a11y": [
      "The count badge is `aria-live=\"polite\"`, so selection changes announce without moving focus.",
      "Select-all / Clear are real buttons with visible focus rings; each card keeps its labelled checkbox and actions.",
      "Empty state is plain text beside an icon, never conveyed by colour alone."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "asset-list": {
    "whenToUse": [
      "Supply `size` and `modified` — they are the reason to choose the list over the grid."
    ],
    "whenNotToUse": [
      "Don't stretch row actions wider than three icon buttons; move secondary actions to `asset-card`."
    ],
    "api": [
      {
        "prop": "assets",
        "type": "AssetItem[]",
        "description": "Assets to list (see asset-card)"
      },
      {
        "prop": "selectedIds / defaultSelectedIds",
        "type": "string[]",
        "description": "Controlled or seed selection; checkboxes render when selection is wired",
        "default": "[]"
      },
      {
        "prop": "onSelectionChange",
        "type": "(ids) => void",
        "description": "Fired on every toggle"
      },
      {
        "prop": "onPreview / onDownload / onDelete",
        "type": "(asset) => void",
        "description": "Row icon actions"
      },
      {
        "prop": "title",
        "type": "string",
        "description": "Optional header with live count badge"
      },
      {
        "prop": "emptyTitle / emptyDescription",
        "type": "string",
        "description": "Empty-state copy",
        "default": "No assets yet"
      },
      {
        "prop": "size",
        "type": "sm \\",
        "description": "default",
        "default": "default"
      }
    ],
    "a11y": [
      "Rows are a real `<ul>`; each checkbox and action button is labelled with the asset name.",
      "Size/modified columns hide progressively below `md`/`lg` and fold into a dotmatrix sub-line on phones, so nothing overflows at 320px.",
      "Missing images fall back to a muted thumb with the kind glyph."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "asset-picker": {
    "whenToUse": [
      "Wire `onConfirm` to close the surrounding dialog/sheet and hand the assets to the caller."
    ],
    "whenNotToUse": [
      "Don't use as a static gallery — `asset-grid` has no search or confirm semantics."
    ],
    "api": [
      {
        "prop": "assets",
        "type": "AssetItem[]",
        "description": "Candidates (see asset-card)"
      },
      {
        "prop": "selectedIds / defaultSelectedIds",
        "type": "string[]",
        "description": "Controlled or seed selection",
        "default": "[]"
      },
      {
        "prop": "onSelectionChange",
        "type": "(ids) => void",
        "description": "Fired on toggle / select-all"
      },
      {
        "prop": "onConfirm",
        "type": "(ids, assets) => void",
        "description": "Footer confirm; disabled at zero selection"
      },
      {
        "prop": "onCancel",
        "type": "() => void",
        "description": "Renders the cancel button only when given"
      },
      {
        "prop": "title / confirmLabel / cancelLabel",
        "type": "string",
        "description": "Copy",
        "default": "Select assets / Confirm / Cancel"
      },
      {
        "prop": "searchPlaceholder",
        "type": "string",
        "description": "Search field placeholder",
        "default": "Search assets…"
      }
    ],
    "a11y": [
      "Search is a labelled `SearchInput` (Escape clears it); the filtered grid and counts update live regions politely.",
      "Confirm is disabled until at least one asset is selected — never a silent no-op.",
      "A no-match query shows a text empty state with a Clear filter action, not a blank panel."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "audio-card": {
    "whenToUse": [
      "Pass real amplitudes and a real `duration` — the cursor, bars, times,",
      "Keep `kind` short; it renders in a dotmatrix badge."
    ],
    "whenNotToUse": [
      "Don't render many tab stops per bar — seeking is one slider control.",
      "Don't hardcode colors; played bars/cursor use `--brand` by design."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Track title beside the play control"
      },
      {
        "prop": "subtitle",
        "type": "string",
        "description": "Optional secondary line under the title"
      },
      {
        "prop": "kind",
        "type": "string",
        "description": "Badge label, e.g. Voice note / Track / Generated",
        "default": "\"Audio\""
      },
      {
        "prop": "waveform",
        "type": "readonly number[]",
        "description": "Amplitudes clamped to 0..1",
        "default": "built-in pattern"
      },
      {
        "prop": "duration",
        "type": "number",
        "description": "Total duration in seconds",
        "default": "0"
      },
      {
        "prop": "playing / defaultPlaying",
        "type": "boolean",
        "description": "Controlled or initial play state",
        "default": "false"
      },
      {
        "prop": "currentTime / defaultCurrentTime",
        "type": "number",
        "description": "Controlled or initial position in seconds",
        "default": "0"
      },
      {
        "prop": "onPlayingChange",
        "type": "(playing: boolean) => void",
        "description": "Toggle / end-of-track callback"
      },
      {
        "prop": "onCurrentTimeChange",
        "type": "(seconds: number) => void",
        "description": "Fires on ticks and seeks"
      },
      {
        "prop": "onSeek",
        "type": "(seconds: number) => void",
        "description": "Fires on click/keyboard seeks"
      },
      {
        "prop": "onEnded",
        "type": "() => void",
        "description": "Fires when playback reaches the end"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables play and seeking",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "default \\",
        "description": "muted",
        "default": "quiet \\"
      },
      {
        "prop": "size",
        "type": "sm \\",
        "description": "lg",
        "default": "md \\"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Optional footer line under the times"
      }
    ],
    "a11y": [
      "The play control is a real `Button` with a dynamic `Play`/`Pause` label and",
      "The waveform is a single `role=\"slider\"` control (not one tab stop per bar)",
      "The slim `Progress` mirror is `aria-hidden`; the slider is the source of",
      "Focus rings use `focus-visible:ring-3 focus-visible:ring-ring/50`."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "audio-player-card": {
    "whenToUse": [
      "Pass stable track `id`s — they are the queue row keys.",
      "Control `position`/`playing` if you attach a real audio element, and seek"
    ],
    "whenNotToUse": [
      "Don't expect audible output: this component never creates an `<audio>` node.",
      "Don't nest another card inside the queue rows; rows are plain buttons."
    ],
    "api": [
      {
        "prop": "tracks",
        "type": "AudioPlayerTrack[]",
        "description": "Tracks in play order; [] renders an empty state",
        "default": "built-in queue"
      },
      {
        "prop": "trackIndex / defaultTrackIndex",
        "type": "number",
        "description": "Current track index, controlled or initial",
        "default": "0"
      },
      {
        "prop": "onTrackIndexChange",
        "type": "(index, track) => void",
        "description": "Fired on transport and queue selection"
      },
      {
        "prop": "playing / defaultPlaying",
        "type": "boolean",
        "description": "Simulated playback state",
        "default": "false"
      },
      {
        "prop": "onPlayingChange",
        "type": "(playing) => void",
        "description": "Fired on play/pause toggle"
      },
      {
        "prop": "position / defaultPosition",
        "type": "number",
        "description": "Playhead in seconds",
        "default": "0"
      },
      {
        "prop": "onPositionChange",
        "type": "(position) => void",
        "description": "Fired on seek and while advancing"
      },
      {
        "prop": "volume / defaultVolume",
        "type": "number",
        "description": "Volume 0–100",
        "default": "70"
      },
      {
        "prop": "onVolumeChange",
        "type": "(volume) => void",
        "description": "Fired when the volume slider moves"
      },
      {
        "prop": "queueOpen / defaultQueueOpen",
        "type": "boolean",
        "description": "Queue list visibility",
        "default": "false"
      },
      {
        "prop": "onQueueOpenChange",
        "type": "(open) => void",
        "description": "Fired when the queue switch toggles"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables transport, sliders, queue rows and switch",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"lg\"",
        "default": "\"md\" \\"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Optional footer below the queue"
      }
    ],
    "a11y": [
      "Transport buttons are labelled `Play`/`Pause`, `Previous track`, and",
      "The queue toggle is a `switch` labelled `Queue`; queue rows are buttons",
      "Focus rings stay visible on every control. The playing equaliser bars use",
      "Layout keeps `min-w-0` truncation so the card stays usable at 320–390px."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "before-after-slider": {
    "whenToUse": [
      "The exact reveal is set from code, a preset, or a synced control rather than by dragging on the image.",
      "A before/after pair needs a visible numeric readout alongside the clip."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "before / after",
        "type": "BeforeAfterSide",
        "description": "src, alt, optional label and CSS filter.",
        "default": "required"
      },
      {
        "prop": "value / defaultValue",
        "type": "number (0–100)",
        "description": "Controlled / uncontrolled reveal percentage.",
        "default": "50"
      },
      {
        "prop": "onValueChange",
        "type": "(value) => void",
        "description": "Fired on slider input."
      },
      {
        "prop": "step",
        "type": "number",
        "description": "Slider step.",
        "default": "1"
      },
      {
        "prop": "showLabels",
        "type": "boolean",
        "description": "Before / after badges.",
        "default": "true"
      },
      {
        "prop": "aspect",
        "type": "\"video\" \\",
        "description": "\"square\"",
        "default": "\"standard\" \\"
      }
    ],
    "a11y": [
      "The slider thumb takes arrow keys (and Home/End); the hint row names the pattern in text with `Kbd` keys.",
      "The percentage is a mono badge, so the reveal amount is never conveyed by position alone.",
      "Both image descriptions are text for screen readers."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "block-builder": {
    "whenToUse": [
      "Generative page assembly inside chat, where the user appends, reorders, and hides page sections before export."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Accessible builder label and heading text.",
        "default": "\"Page blocks\""
      },
      {
        "prop": "blocks",
        "type": "BlockBuilderBlock[]",
        "description": "Controlled blocks ({ id, type, visible })."
      },
      {
        "prop": "defaultBlocks",
        "type": "BlockBuilderBlock[]",
        "description": "Initial blocks when uncontrolled.",
        "default": "hero + features"
      },
      {
        "prop": "onBlocksChange",
        "type": "(blocks) => void",
        "description": "Called after add, remove, reorder, or visibility changes."
      },
      {
        "prop": "device",
        "type": "\"desktop\" \\",
        "description": "—",
        "default": "\"mobile\""
      },
      {
        "prop": "defaultDevice",
        "type": "\"desktop\" \\",
        "description": "\"desktop\"",
        "default": "\"mobile\""
      },
      {
        "prop": "onDeviceChange",
        "type": "(device) => void",
        "description": "Called when the device preview changes."
      },
      {
        "prop": "variant / size",
        "type": "cva props",
        "description": "Root surface variant and padding size (plain, sm).",
        "default": "\"default\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes."
      }
    ],
    "a11y": [
      "Icon-only controls (move, remove) carry explicit `aria-label`s; palette and device buttons use visible text with `aria-pressed` on the device toggle.",
      "Visibility switches are labeled per block (`Show Hero block`, …) and hidden blocks also get sr-only \"(hidden)\" text — state is never conveyed by color or opacity alone.",
      "The block count is real dotmatrix text (`02 BLOCKS · 01 VISIBLE`), not position-only.",
      "Keyboard: `Tab` reaches every control; `Space`/`Enter` activates buttons and toggles switches via the Base UI primitives. Focus rings are visible and never removed."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "flow-builder",
      "canvas-frame"
    ]
  },
  "block-card": {
    "whenToUse": [
      "Pass `onDuplicate`/`onDelete` only when the builder supports those operations — absent handlers hide the buttons.",
      "Keep preview children short; the preview is a thumbnail, not the editor."
    ],
    "whenNotToUse": [
      "Don't nest interactive editors inside the preview — the header already owns the block's actions."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Block name in the header; also names the actions"
      },
      {
        "prop": "blockType",
        "type": "string",
        "description": "Block type label rendered as a badge"
      },
      {
        "prop": "blockId",
        "type": "string",
        "description": "Telemetry ID shown in dotmatrix type"
      },
      {
        "prop": "description",
        "type": "string",
        "description": "Secondary line under the title"
      },
      {
        "prop": "visible",
        "type": "boolean",
        "description": "Controlled visibility; omit for internal state"
      },
      {
        "prop": "defaultVisible",
        "type": "boolean",
        "description": "Initial visibility when uncontrolled",
        "default": "true"
      },
      {
        "prop": "onVisibleChange",
        "type": "(visible: boolean) => void",
        "description": "Fired when the visibility switch changes"
      },
      {
        "prop": "onDuplicate",
        "type": "() => void",
        "description": "When provided, renders a duplicate button"
      },
      {
        "prop": "onDelete",
        "type": "() => void",
        "description": "When provided, renders a delete button"
      },
      {
        "prop": "dragHandleLabel",
        "type": "string",
        "description": "Accessible name for the grip affordance",
        "default": "\"Drag to reorder block\""
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables the switch and actions",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"muted\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "state",
        "type": "\"visible\" \\",
        "description": "derived",
        "default": "\"hidden\""
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Preview content; dimmed while the block is hidden"
      }
    ],
    "a11y": [
      "The grip is a decorative affordance with an accessible name (`dragHandleLabel`, exposed as an `img` role) so assistive tech announces that the block can be reordered; actual reordering is owned by the page builder.",
      "Visibility is a real `Switch` with an `aria-label` naming the block (\"Show Hero block\"), so the toggle is operable by keyboard and announced on/off.",
      "Duplicate and delete are icon buttons with block-specific `aria-label`s and visible focus rings.",
      "The preview dimming transitions with an eased tween and collapses under `prefers-reduced-motion`."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "brush-tools": {
    "whenToUse": [
      "Painting, masking and retouch surfaces that need a compact brush palette."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "brushSize / defaultBrushSize",
        "type": "number",
        "description": "Brush diameter in px (4–120)",
        "default": "44"
      },
      {
        "prop": "hardness / defaultHardness",
        "type": "number",
        "description": "Edge hardness, 0–100",
        "default": "80"
      },
      {
        "prop": "eraser / defaultEraser",
        "type": "boolean",
        "description": "Eraser mode (Switch)",
        "default": "false"
      },
      {
        "prop": "onChange",
        "type": "(next) => void",
        "description": "Fired with the full next tool state"
      },
      {
        "prop": "canUndo / canRedo",
        "type": "boolean",
        "description": "Enable the history buttons",
        "default": "false"
      },
      {
        "prop": "onUndo / onRedo",
        "type": "() => void",
        "description": "History callbacks"
      }
    ],
    "a11y": [
      "Sliders carry `aria-label`s and mono readouts; the eraser is a labelled Switch.",
      "Undo/redo are icon buttons with aria-labels and visible focus rings; they disable when history is empty.",
      "The preview dot is decorative (`aria-hidden`) and the summary line is `aria-live`."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "canvas-frame": {
    "whenToUse": [
      "Generative editors and previews that need a page/artboard surface with margins, safe areas, and zoom."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Top-left frame label",
        "default": "\"Canvas frame\""
      },
      {
        "prop": "dimensions",
        "type": "string",
        "description": "Size label (dotmatrix)",
        "default": "derived from aspect"
      },
      {
        "prop": "aspect",
        "type": "\"16/9\" \\",
        "description": "\"1/1\" \\",
        "default": "\"4/3\" \\"
      },
      {
        "prop": "guides / defaultGuides",
        "type": "boolean",
        "description": "Safe-area guides overlay, Switch-controlled",
        "default": "true"
      },
      {
        "prop": "onGuidesChange",
        "type": "(guides) => void",
        "description": "Fired when the Guides switch toggles"
      },
      {
        "prop": "zoom / defaultZoom",
        "type": "number",
        "description": "Zoom percent, steps 50–200",
        "default": "100"
      },
      {
        "prop": "onZoomChange",
        "type": "(zoom) => void",
        "description": "Fired on zoom change"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables the zoom buttons and Guides switch",
        "default": "false"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Content centred on the surface",
        "default": "placeholder"
      }
    ],
    "a11y": [
      "Guides and corner dots are decorative (`aria-hidden`); the frame title and size label carry the meaning as text.",
      "The Guides control is a labelled switch; zoom buttons are labelled icon buttons and the percent readout is `aria-live`.",
      "Zoom uses an eased scale transition that collapses to none under `prefers-reduced-motion` (`motion-reduce:transition-none`).",
      "The frame is full-width on small screens; guides stay legible because they use percentage insets."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "artboard",
      "aspect-picker",
      "image-preview"
    ]
  },
  "canvas-toolbar": {
    "whenToUse": [
      "Image, illustration and generative canvas editors."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "tool / defaultTool",
        "type": "CanvasTool",
        "description": "Active tool",
        "default": "\"brush\""
      },
      {
        "prop": "zoom / defaultZoom",
        "type": "number",
        "description": "Zoom percent, steps 25–400",
        "default": "100"
      },
      {
        "prop": "canUndo / canRedo",
        "type": "boolean",
        "description": "Enable history buttons",
        "default": "false"
      },
      {
        "prop": "onToolChange / onZoomChange",
        "type": "callbacks",
        "description": "Selection callbacks"
      },
      {
        "prop": "onUndo / onRedo / onSave / onExport",
        "type": "callbacks",
        "description": "Action callbacks"
      }
    ],
    "a11y": [
      "`role=\"toolbar\"` with an aria-label; tools are a labelled toggle group with pressed state and tooltips via `title`.",
      "Zoom is announced (`aria-live`) with a mono percent readout; Fit returns to 100% and disables there.",
      "Every control keeps a visible focus ring. The bar wraps on narrow screens — tools, zoom and actions stack without overflowing."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "character-card": {
    "whenToUse": [
      "Keep `meta` in the dotmatrix face (levels, chapters, IDs) and body copy in normal weight.",
      "Pass `portraitAlt` whenever `portraitSrc` is set."
    ],
    "whenNotToUse": [
      "Don't use trait chips as navigation — they toggle state, they don't route.",
      "Don't overload the description; one or two lines keep the card scannable at 390px."
    ],
    "api": [
      {
        "prop": "name",
        "type": "string",
        "description": "Character display name; initials sigil derives from it"
      },
      {
        "prop": "role",
        "type": "string",
        "description": "Role label shown as a badge beside the name"
      },
      {
        "prop": "meta",
        "type": "string",
        "description": "Dotmatrix telemetry line, e.g. LVL 12 · CHAPTER 03"
      },
      {
        "prop": "description",
        "type": "string",
        "description": "One or two lines of character description"
      },
      {
        "prop": "portraitSrc",
        "type": "string",
        "description": "Portrait image URL; falls back to initials"
      },
      {
        "prop": "portraitAlt",
        "type": "string",
        "description": "Alt text for the portrait image",
        "default": "name"
      },
      {
        "prop": "traits",
        "type": "string[]",
        "description": "Trait labels rendered as toggleable chips",
        "default": "[]"
      },
      {
        "prop": "activeTraits",
        "type": "string[]",
        "description": "Controlled active trait set",
        "default": "all traits"
      },
      {
        "prop": "mood",
        "type": "cheerful \\",
        "description": "focused \\",
        "default": "calm \\"
      },
      {
        "prop": "moodLabel",
        "type": "string",
        "description": "Overrides the mood label text",
        "default": "mood label"
      },
      {
        "prop": "layout",
        "type": "default \\",
        "description": "default",
        "default": "compact"
      },
      {
        "prop": "editable",
        "type": "boolean",
        "description": "Shows the Edit button and inline name editing",
        "default": "true"
      },
      {
        "prop": "editLabel",
        "type": "string",
        "description": "Label for the edit trigger",
        "default": "Edit"
      },
      {
        "prop": "onNameChange",
        "type": "(name: string) => void",
        "description": "Called with the saved name"
      },
      {
        "prop": "onEdit",
        "type": "(name: string) => void",
        "description": "Called after an inline edit is confirmed"
      },
      {
        "prop": "onTraitToggle",
        "type": "(trait: string, active: boolean) => void",
        "description": "Called when a trait chip toggles"
      },
      {
        "prop": "onMoodChange",
        "type": "(mood) => void",
        "description": "Makes the mood pill a button; called with the current mood"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Extra content below the traits"
      }
    ],
    "a11y": [
      "Trait chips are real buttons with `aria-pressed`; the group is labelled \"Character traits\".",
      "The mood pill is a labelled button when `onMoodChange` is provided, otherwise `role=\"status\"` text with an `aria-label`.",
      "Inline editing uses a labelled input (`autoFocus`, Enter to save, Escape to cancel); Save/Cancel and Edit keep visible `focus-visible` rings.",
      "All motion is eased token tweens and collapses under `prefers-reduced-motion` (`motion-reduce:transform-none`)."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "cta-block": {
    "whenToUse": [
      "Keep the heading to one short sentence and the supporting line to one or two lines.",
      "Give the primary CTA a verb-led label and at most one secondary ghost link."
    ],
    "whenNotToUse": [
      "Don't add gradient, aurora, or glass fills — the surface stays matte and tonal.",
      "Don't nest cards or extra panels inside the band; use `children` only for a single inline element if needed."
    ],
    "api": [
      {
        "prop": "title",
        "type": "ReactNode",
        "description": "Centered heading, rendered as <h2> and used as the section label",
        "default": "— (required)"
      },
      {
        "prop": "description",
        "type": "ReactNode",
        "description": "Supporting line below the heading"
      },
      {
        "prop": "eyebrow",
        "type": "ReactNode",
        "description": "Dotmatrix meta line above the heading"
      },
      {
        "prop": "meta",
        "type": "ReactNode",
        "description": "Dotmatrix footnote below the actions"
      },
      {
        "prop": "surface",
        "type": "\"flat\" \\",
        "description": "\"tonal\"",
        "default": "\"tonal\""
      },
      {
        "prop": "primaryLabel",
        "type": "string",
        "description": "Primary CTA label (composes Button, size=\"lg\")"
      },
      {
        "prop": "primaryHref",
        "type": "string",
        "description": "Renders the primary CTA as an anchor"
      },
      {
        "prop": "onPrimaryClick",
        "type": "MouseEventHandler<HTMLButtonElement>",
        "description": "Primary CTA click handler (button form)"
      },
      {
        "prop": "secondaryLabel",
        "type": "string",
        "description": "Secondary ghost action label"
      },
      {
        "prop": "secondaryHref",
        "type": "string",
        "description": "Renders the secondary action as an anchor"
      },
      {
        "prop": "onSecondaryClick",
        "type": "MouseEventHandler<HTMLButtonElement>",
        "description": "Secondary click handler (button form)"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables button-form actions; ignored for href form",
        "default": "false"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Extra content between the supporting line and the actions"
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the variant classes"
      }
    ],
    "a11y": [
      "The band is a `<section>` labelled by its `<h2>` heading (`aria-labelledby`), so assistive tech announces it as a named region.",
      "Actions are real buttons or anchors with the library focus ring (`focus-visible:ring-3 focus-visible:ring-ring/50`) inherited from `Button`; both are keyboard operable in tab order.",
      "The eyebrow and meta lines are plain text in the `font-dotmatrix` face — keep them short and non-essential, never the sole carrier of meaning.",
      "Color-motion transitions collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`), and the layout stacks actions full-width below `sm`, so it stays usable at 390px."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "embed-block": {
    "whenToUse": [
      "Embedding a video or rich-media provider at section scale in an",
      "Showing several embeds at different aspect ratios (16:9, 4:3, 21:9)"
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Caption title below the frame",
        "default": "\"Embedded media\""
      },
      {
        "prop": "host",
        "type": "string",
        "description": "Dotmatrix host under the title, e.g. youtube.com",
        "default": "\"example.com\""
      },
      {
        "prop": "meta",
        "type": "string",
        "description": "Extra dotmatrix meta after the host, e.g. 12:04"
      },
      {
        "prop": "provider",
        "type": "string",
        "description": "Provider badge in the frame corner, e.g. YouTube",
        "default": "\"Video\""
      },
      {
        "prop": "posterLabel",
        "type": "string",
        "description": "Dotmatrix label under the affordance; derived from aspect when omitted",
        "default": "derived"
      },
      {
        "prop": "aspect",
        "type": "\"16/9\" \\",
        "description": "\"21/9\"",
        "default": "\"4/3\" \\"
      },
      {
        "prop": "playing / defaultPlaying",
        "type": "boolean",
        "description": "Controlled / initial playing state",
        "default": "false"
      },
      {
        "prop": "onPlayingChange",
        "type": "(playing: boolean) => void",
        "description": "Fires when the play/pause affordance toggles"
      },
      {
        "prop": "href",
        "type": "string",
        "description": "Destination for the caption Open link (new tab); wins over onOpen"
      },
      {
        "prop": "onOpen",
        "type": "() => void",
        "description": "Fires from the Open button when no href link is rendered"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables the play affordance and the Open action",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Poster/embed content layered inside the frame"
      }
    ],
    "a11y": [
      "The centre control is a real button labelled **Play embed** /",
      "The caption Open action is labelled `Open <title>`; with `href` it is",
      "Host and meta render in `font-dotmatrix` with tabular numbers. The",
      "`disabled` disables both the play affordance and the Open action."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "button",
      "badge",
      "video-preview"
    ]
  },
  "embed-card": {
    "whenToUse": [
      "Pass `provider` and a one-line `description` so the dotmatrix host line and clamped summary stay informative at 390px."
    ],
    "whenNotToUse": [
      "Don't use for internal navigation — use a link or button; don't embed rich media here — use `video-card` or `embed-block` for iframes."
    ],
    "api": [
      {
        "prop": "link",
        "type": "EmbedLink",
        "description": "{ id, url, title, description?, provider?, host?, faviconUrl? }"
      },
      {
        "prop": "onOpen",
        "type": "(link) => void",
        "description": "When given, the open action is a button; otherwise it renders a new-tab anchor to link.url"
      },
      {
        "prop": "onCopyLink",
        "type": "(link) => void",
        "description": "Called after a copy attempt for link.url"
      },
      {
        "prop": "copyable",
        "type": "boolean",
        "description": "Render the copy-link button (flips to “Copied” for ~1.6s)",
        "default": "true"
      },
      {
        "prop": "variant",
        "type": "default \\",
        "description": "default",
        "default": "quiet"
      },
      {
        "prop": "size",
        "type": "sm \\",
        "description": "default",
        "default": "default"
      }
    ],
    "a11y": [
      "The tile and provider glyphs are decorative (`aria-hidden`); host, title and description carry the meaning as text.",
      "The open action is labelled `Open <title>` (button) or `Open <title> in a new tab` (anchor); the copy action is labelled `Copy link to <title>` and announces “Copied” via `aria-live=\"polite\"`.",
      "Every control keeps a visible `focus-visible:ring-3 ring-ring/50` ring, and the card itself shows a focus-within ring.",
      "A missing or unloadable `faviconUrl` falls back to the provider glyph tile, so the card never renders a broken image."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "faq-block": {
    "whenToUse": [
      "A support, billing or product FAQ section on a marketing or help page.",
      "Short lists (roughly 3–8 questions) a visitor can scan without searching."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "items",
        "type": "FaqBlockItem[]",
        "description": "Entries with id, question, answer, optional disabled. Empty renders emptyMessage.",
        "default": "[]"
      },
      {
        "prop": "mode",
        "type": "\"single\" \\",
        "description": "\"single\"",
        "default": "\"multiple\""
      },
      {
        "prop": "value / onValueChange",
        "type": "string[] / (value: string[]) => void",
        "description": "Controlled open ids."
      },
      {
        "prop": "defaultValue",
        "type": "string[]",
        "description": "Uncontrolled ids open on first render.",
        "default": "[]"
      },
      {
        "prop": "eyebrow",
        "type": "ReactNode",
        "description": "Dotmatrix eyebrow above the heading."
      },
      {
        "prop": "title",
        "type": "ReactNode",
        "description": "Section heading (h2); pass null to hide.",
        "default": "\"Frequently asked questions\""
      },
      {
        "prop": "description",
        "type": "ReactNode",
        "description": "Supporting copy under the heading."
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"card\""
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables every item.",
        "default": "false"
      },
      {
        "prop": "showCount",
        "type": "boolean",
        "description": "Dotmatrix question counter in the header.",
        "default": "true"
      },
      {
        "prop": "footer",
        "type": "ReactNode",
        "description": "Slot below the list, e.g. a support link."
      },
      {
        "prop": "emptyMessage",
        "type": "ReactNode",
        "description": "Shown when items is empty.",
        "default": "\"No questions yet.\""
      },
      {
        "prop": "className, id, ARIA props",
        "type": "—",
        "description": "Forwarded to the root <section>."
      }
    ],
    "a11y": [
      "The root is a `<section>` labelled by its heading; each question is a real button with `aria-expanded` wired to its panel by the Accordion primitive.",
      "Keyboard: `Tab` moves through the questions, `Enter` / `Space` toggles the focused answer. Focus rings stay visible (`focus-visible:ring-3`).",
      "The chevron rotation and panel height use eased tokens only, and collapse under `prefers-reduced-motion` via the global token rule."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "accordion"
    ]
  },
  "feature-block": {
    "whenToUse": [
      "A landing or docs section that lists what a product or surface does, in 2–4 columns.",
      "Replacing a hand-rolled heading-plus-card-grid with one token-driven block."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "eyebrow",
        "type": "ReactNode",
        "description": "Small telemetry line above the title."
      },
      {
        "prop": "title",
        "type": "ReactNode",
        "description": "Section heading, rendered as an h2."
      },
      {
        "prop": "description",
        "type": "ReactNode",
        "description": "One-line intro under the title."
      },
      {
        "prop": "features",
        "type": "FeatureBlockItem[]",
        "description": "Cells to render: { id?, icon?, title, description? }. icon is any node, typically a Phosphor icon with weight=\"light\"."
      },
      {
        "prop": "columns",
        "type": "\"2\" \\",
        "description": "\"4\"",
        "default": "\"3\" \\"
      },
      {
        "prop": "gridClassName",
        "type": "string",
        "description": "Extra classes merged onto the grid."
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Custom grid content; replaces features when given."
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged onto the root section."
      }
    ],
    "a11y": [
      "The root is a `section` labelled by its heading (`aria-labelledby` points at the `h2` when `title` is set).",
      "Cells are a real list (`ul`/`li`); cell titles are `h3`s under the section `h2`.",
      "Icons are decorative: the tonal square is `aria-hidden`, so pass `aria-hidden` on the icon node itself as in the example. Meaning lives in the title and copy, never in color alone.",
      "Cells are not interactive, so they take no focus ring. Keep any controls you compose around the block (links, buttons) on the standard `focus-visible:ring-3 focus-visible:ring-ring/50` treatment."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "field-builder": {
    "whenToUse": [
      "Keep `label` non-empty so the preview (and the toggle switch's accessible name) stays meaningful; an empty label falls back to \"Untitled field\".",
      "Pass `value` + `onChange` when the config lives in a larger form-builder state."
    ],
    "whenNotToUse": [
      "Don't model a whole schema (many fields, ordering, validation rules) with this panel — it deliberately edits exactly one field."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Panel heading",
        "default": "\"Field\""
      },
      {
        "prop": "value",
        "type": "FieldConfig",
        "description": "Controlled field configuration"
      },
      {
        "prop": "defaultValue",
        "type": "Partial<FieldConfig>",
        "description": "Initial configuration merged over the defaults"
      },
      {
        "prop": "onChange",
        "type": "(next: FieldConfig) => void",
        "description": "Fired with the full next config on any edit"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables every builder control and the preview",
        "default": "false"
      },
      {
        "prop": "showPreview",
        "type": "boolean",
        "description": "Shows the live preview section",
        "default": "true"
      },
      {
        "prop": "variant / size",
        "type": "\"default\" \\",
        "description": "\"sm\"",
        "default": "\"plain\" / \"default\" \\"
      }
    ],
    "a11y": [
      "Builder inputs have real `<label>`s; option inputs use visually hidden labels (`Option 1`, …).",
      "Type chips expose `aria-pressed` inside a labelled `Field type` group; required/disabled are labelled switches.",
      "The preview control is labelled by the configured field label; a required field adds a visible `*`, screen-reader-only `(required)` text, and `aria-required`.",
      "Focus rings use `focus-visible:ring-3 focus-visible:ring-ring/50`; transitions are eased tweens only and collapse under `motion-reduce`."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "form-block": {
    "whenToUse": [
      "Keep the heading to one short sentence and the hint to one line on typing/privacy.",
      "Wire `onSubmitSuccess` to your real signup endpoint; the block owns validation and state, not persistence."
    ],
    "whenNotToUse": [
      "Don't add gradient, glass, or extra nested cards — the surface stays matte with a hairline border.",
      "Don't rely on the readout as the only record of the signup; persist the values in `onSubmitSuccess`."
    ],
    "api": [
      {
        "prop": "title",
        "type": "ReactNode",
        "description": "Heading, rendered as <h2> and used as the section label",
        "default": "— (required)"
      },
      {
        "prop": "description",
        "type": "ReactNode",
        "description": "Supporting line below the heading"
      },
      {
        "prop": "badgeLabel",
        "type": "ReactNode",
        "description": "Status Badge above the heading; pass null to hide",
        "default": "\"Newsletter\""
      },
      {
        "prop": "meta",
        "type": "ReactNode",
        "description": "Dotmatrix footnote below the form"
      },
      {
        "prop": "surface",
        "type": "\"card\" \\",
        "description": "\"tonal\"",
        "default": "\"flat\" \\"
      },
      {
        "prop": "showNameField",
        "type": "boolean",
        "description": "Renders the optional name field above the email field",
        "default": "false"
      },
      {
        "prop": "nameLabel / namePlaceholder",
        "type": "string",
        "description": "Name field label and placeholder",
        "default": "\"Name\" / \"Your name\""
      },
      {
        "prop": "emailLabel / emailPlaceholder",
        "type": "string",
        "description": "Email field label and placeholder",
        "default": "\"Email address\" / \"you@example.com\""
      },
      {
        "prop": "submitLabel",
        "type": "string",
        "description": "Submit button label",
        "default": "\"Subscribe\""
      },
      {
        "prop": "hint",
        "type": "ReactNode",
        "description": "Helper text under the email field; replaced by the error text on failure"
      },
      {
        "prop": "successMessage",
        "type": "ReactNode",
        "description": "Message shown in the success state",
        "default": "You're on the list — …"
      },
      {
        "prop": "defaultName / defaultEmail",
        "type": "string",
        "description": "Initial values; also restored by the success-state reset",
        "default": "\"\""
      },
      {
        "prop": "validateEmail",
        "type": "(email: string) => string \\",
        "description": "undefined",
        "default": "null \\"
      },
      {
        "prop": "onSubmitSuccess",
        "type": "(values: { email: string; name?: string }) => void",
        "description": "Fired once with trimmed values when validation passes"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables the name/email inputs and the submit button",
        "default": "false"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Extra content between the supporting line and the form"
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the variant classes"
      }
    ],
    "a11y": [
      "The block is a `<section>` labelled by its `<h2>` (`aria-labelledby`); every field has a real `<label htmlFor>` association.",
      "On an invalid submit the email `Input` gets `aria-invalid=\"true\"` and `aria-describedby` pointing at the error text (`role=\"alert\"`); the error clears as soon as the field is edited. The form uses `noValidate` so this custom validation is the single source of truth.",
      "On success the form is replaced by a `role=\"status\"` panel (check icon, `Subscribed` badge, dotmatrix readout `SUBSCRIBED · <email>`); focus moves to that panel, and the reset action returns focus to the email field.",
      "Inputs and buttons keep the library focus ring (`focus-visible:ring-3 focus-visible:ring-ring/50`), transitions collapse under `prefers-reduced-motion`, and below `sm` the fields and the submit button stack full-width, so the block stays usable at 390px."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "form-preview": {
    "whenToUse": [
      "**Do** give every field a stable, slug-like `id` — it keys the value and",
      "**Do** keep labels short; on narrow screens fields stack full-width.",
      "**Don't** rely on `placeholder` as the only label — it is not announced."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "fields",
        "type": "FormPreviewField[]",
        "description": "Schema: { id, label, type, required?, placeholder?, options? }"
      },
      {
        "prop": "title",
        "type": "string",
        "description": "Heading above the fields"
      },
      {
        "prop": "description",
        "type": "string",
        "description": "Muted copy under the title"
      },
      {
        "prop": "submitLabel",
        "type": "string",
        "description": "Submit button label",
        "default": "\"Submit\""
      },
      {
        "prop": "resetLabel",
        "type": "string",
        "description": "Reset button label",
        "default": "\"Reset\""
      },
      {
        "prop": "initialValues",
        "type": "Record<string, string \\",
        "description": "—",
        "default": "boolean>"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables every control and action",
        "default": "false"
      },
      {
        "prop": "density",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"compact\""
      },
      {
        "prop": "onSubmit",
        "type": "(values) => void",
        "description": "Called with collected values after a valid submit"
      },
      {
        "prop": "onReset",
        "type": "() => void",
        "description": "Called after resetting"
      }
    ],
    "a11y": [
      "Every control has a visible `<label>`; `select` and `toggle` controls use",
      "Required fields are marked with a `*` plus screen-reader-only",
      "Errors use `aria-invalid` + `aria-describedby` to a `role=\"alert\"`",
      "Controls keep the primitives' visible `focus-visible` rings, and all"
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "gallery-block": {
    "whenToUse": [
      "Give every piece a stable `id` and a short `title` — both drive keys, selection and the accessible name.",
      "Keep `kind` values consistent if you filter by kind in your own chrome (as the example does)."
    ],
    "whenNotToUse": [
      "Don't put interactive controls inside a tile button; report selection through `onSelectedIdChange` and render actions beside the gallery.",
      "Don't rely on the caption bar alone for essential copy — it is hover/focus-revealed by design."
    ],
    "api": [
      {
        "prop": "eyebrow",
        "type": "ReactNode",
        "description": "Dotmatrix telemetry line above the title"
      },
      {
        "prop": "title",
        "type": "ReactNode",
        "description": "Section heading (h2, labels the section)"
      },
      {
        "prop": "description",
        "type": "ReactNode",
        "description": "Intro copy under the title"
      },
      {
        "prop": "action",
        "type": "ReactNode",
        "description": "Header-side node beside the counter badge"
      },
      {
        "prop": "items",
        "type": "GalleryBlockItem[]",
        "description": "Pieces (id, title, caption, meta, kind, src, aspect)",
        "default": "[]"
      },
      {
        "prop": "layout",
        "type": "\"masonry\" \\",
        "description": "\"masonry\"",
        "default": "\"grid\""
      },
      {
        "prop": "columns",
        "type": "\"2\" \\",
        "description": "\"4\"",
        "default": "\"3\" \\"
      },
      {
        "prop": "selectedId",
        "type": "string \\",
        "description": "uncontrolled",
        "default": "null"
      },
      {
        "prop": "defaultSelectedId",
        "type": "string \\",
        "description": "null",
        "default": "null"
      },
      {
        "prop": "onSelectedIdChange",
        "type": "(nextId, item) => void",
        "description": "Fired on toggle with the next id (or null on deselect)"
      },
      {
        "prop": "onSelect",
        "type": "(item) => void",
        "description": "Fired on every tile activation"
      },
      {
        "prop": "showCount",
        "type": "boolean",
        "description": "Show the {n} pieces header badge",
        "default": "true"
      },
      {
        "prop": "gridClassName",
        "type": "string",
        "description": "Merged onto the masonry/grid list"
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the section classes"
      }
    ],
    "a11y": [
      "Tiles are native `<button>`s: Tab reaches every piece, Enter/Space toggles selection, and the focus ring is always visible (`focus-visible:ring-3`).",
      "The caption bar fades in on hover and on `focus-within` (eased opacity, `motion-reduce` collapses the transition) and stays pinned while selected; the full title, caption, kind and meta are also folded into the tile's `aria-label`, with `aria-pressed` + `, selected` marking state.",
      "The section is labelled by its heading (`aria-labelledby`); the piece counter is plain text."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "generated-chart-card": {
    "whenToUse": [
      "Agent-generated chart results inside chat, where the model supplies a small numeric series plus an insight.",
      "Regenerable summaries: wire `onRegenerate` to fetch or cycle a new dataset."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Card heading and accessible chart name."
      },
      {
        "prop": "data",
        "type": "{ label: string; value: number; highlighted?: boolean }[]",
        "description": "Bar values. The maximum bar uses the brand fill unless a datum sets highlighted."
      },
      {
        "prop": "insight",
        "type": "string",
        "description": "One-line AI insight under the heading."
      },
      {
        "prop": "range",
        "type": "string",
        "description": "Footer range label, rendered in dotmatrix."
      },
      {
        "prop": "unit",
        "type": "string",
        "description": "Unit suffix for values (ignored when valueFormatter is set)."
      },
      {
        "prop": "valueFormatter",
        "type": "(value: number) => string",
        "description": "Formats values for tooltips, focus labels, and the summary."
      },
      {
        "prop": "badgeLabel",
        "type": "string",
        "description": "Header badge text next to the sparkle glyph.",
        "default": "\"AI\""
      },
      {
        "prop": "onRegenerate",
        "type": "() => void",
        "description": "When supplied, shows the footer Regenerate button."
      },
      {
        "prop": "regenerateLabel",
        "type": "string",
        "description": "Regenerate button text.",
        "default": "\"Regenerate\""
      },
      {
        "prop": "isRegenerating",
        "type": "boolean",
        "description": "Disables Regenerate, shows \"Regenerating…\", and marks the card busy.",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"default\"",
        "default": "\"default\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the variant classes."
      }
    ],
    "a11y": [
      "The card is a labelled `<section>` (`aria-labelledby` the heading). The SVG is `role=\"img\"` with a summary name (leading point and value), and each bar group is focusable with its own `label: value` name, plus a screen-reader-only value list.",
      "State is never color alone: the leading point is named in the summary and every value is available as text on focus/hover.",
      "Keyboard: `Tab` — reach each bar and the Regenerate button; focus-visible styling is the ring outline on the bar and the button's ring.",
      "`prefers-reduced-motion` disables the bar height transition."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "chart-artifact",
      "breakdown-chart"
    ]
  },
  "generated-list-card": {
    "whenToUse": [
      "Pass a stable `cycleKey` (or new item ids) when regenerating so the stagger replays cleanly.",
      "Keep `detail` short — it is a dotmatrix readout, not a second line of copy."
    ],
    "whenNotToUse": [
      "Don't use a second hidden list inside the card; one component per folder."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Card heading",
        "default": "\"Generated list\""
      },
      {
        "prop": "badgeLabel",
        "type": "string",
        "description": "Header badge text",
        "default": "\"Generated\""
      },
      {
        "prop": "tone",
        "type": "sky \\",
        "description": "…",
        "default": "emerald \\"
      },
      {
        "prop": "items",
        "type": "GeneratedListItem[]",
        "description": "Rows: { id, label, detail? }"
      },
      {
        "prop": "checkedIds",
        "type": "string[]",
        "description": "Controlled checked ids; omit for uncontrolled"
      },
      {
        "prop": "defaultCheckedIds",
        "type": "string[]",
        "description": "Initial checked ids when uncontrolled"
      },
      {
        "prop": "onCheckedChange",
        "type": "(item, checked, nextIds) => void",
        "description": "Fired on every row toggle"
      },
      {
        "prop": "onCopyAll",
        "type": "(labels: string[]) => void",
        "description": "Checked labels, or all labels when none checked; internal clipboard fallback when omitted"
      },
      {
        "prop": "onRegenerate",
        "type": "() => void",
        "description": "Shows the Regenerate button; cycle your item set here"
      },
      {
        "prop": "copied",
        "type": "boolean",
        "description": "Controlled copied state; flips internally when omitted"
      },
      {
        "prop": "showCopyAll / showRegenerate",
        "type": "boolean",
        "description": "Action visibility",
        "default": "true / —"
      },
      {
        "prop": "model / tokens / latencyMs / generation",
        "type": "string \\",
        "description": "—",
        "default": "number"
      },
      {
        "prop": "footerMeta",
        "type": "string",
        "description": "Overrides the composed footer meta"
      },
      {
        "prop": "cycleKey",
        "type": "string \\",
        "description": "—",
        "default": "number"
      },
      {
        "prop": "emptyLabel",
        "type": "string",
        "description": "Empty-state text",
        "default": "\"No items generated yet.\""
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables checkboxes and actions",
        "default": "false"
      }
    ],
    "a11y": [
      "Each row checkbox is labelled `Select <label>` and is fully keyboard operable; buttons keep the shared visible focus ring.",
      "A visually hidden live region announces how many items are selected.",
      "Rows enter with the token `s02-list-in` stagger (CSS animation delays, eased); `prefers-reduced-motion` collapses the entrance via the token choreography guard. Regenerating replays the stagger by remounting the list.",
      "The card is usable at 390px: rows truncate labels and keep the detail readout from overflowing."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "generated-table-card": {
    "whenToUse": [
      "**Do** pass a specific `sourceNote` (system, export, date range) so readers can judge freshness.",
      "**Do** keep cell values free of tabs/newlines when possible; they are collapsed in TSV but shown verbatim on screen.",
      "**Don't** use it for interactive grids that need sorting or selection — use `data-table`."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Card title",
        "default": "dataset title / \"Generated table\""
      },
      {
        "prop": "sourceNote",
        "type": "string",
        "description": "Provenance line under the title",
        "default": "dataset note / verify reminder"
      },
      {
        "prop": "aiLabel",
        "type": "string",
        "description": "Badge label; \"\" hides the badge",
        "default": "\"AI generated\""
      },
      {
        "prop": "caption",
        "type": "string",
        "description": "Screen-reader-only <caption>",
        "default": "title + row count"
      },
      {
        "prop": "columns",
        "type": "GeneratedTableColumn[]",
        "description": "{ key, label, align?, numeric? }; ignored when datasets is set",
        "default": "[]"
      },
      {
        "prop": "rows",
        "type": "GeneratedTableRow[]",
        "description": "Row objects keyed by column key",
        "default": "[]"
      },
      {
        "prop": "datasets",
        "type": "GeneratedTableDataset[]",
        "description": "{ id, title?, sourceNote?, caption?, columns, rows } datasets for Regenerate"
      },
      {
        "prop": "datasetIndex / defaultDatasetIndex",
        "type": "number",
        "description": "Controlled / initial active dataset",
        "default": "0"
      },
      {
        "prop": "onDatasetChange / onRegenerate",
        "type": "(dataset, index) => void",
        "description": "Called when Regenerate cycles"
      },
      {
        "prop": "onCopyTsv",
        "type": "(tsv: string) => void",
        "description": "Called with the exact TSV payload"
      },
      {
        "prop": "copyLabel / copiedLabel / regenerateLabel",
        "type": "string",
        "description": "Footer button labels",
        "default": "\"Copy TSV\" / \"Copied\" / \"Regenerate\""
      },
      {
        "prop": "showRegenerate",
        "type": "boolean",
        "description": "Forces the Regenerate button on/off",
        "default": "auto (needs 2+ datasets)"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables both footer buttons",
        "default": "false"
      },
      {
        "prop": "variant / size",
        "type": "\"default\" \\",
        "description": "\"md\"",
        "default": "\"quiet\" / \"sm\" \\"
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the variant classes"
      }
    ],
    "a11y": [
      "The table carries a screen-reader-only `<caption>` naming the table and its row count; column headers use `scope=\"col\"`.",
      "The row count is a polite live region, so dataset cycling is announced.",
      "Both footer actions are real buttons with visible focus rings and ≥28px targets; the copied state is announced via `aria-live` on the label.",
      "Motion is limited to the shared eased button/card transitions, disabled under `prefers-reduced-motion`."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "generated-text-card": {
    "whenToUse": [
      "Pass finished strings: StreamingText replays whenever the text changes, so drive real token streams elsewhere and hand this card complete results.",
      "Give `texts` a small cycle (two or three) when Regenerate should offer alternatives."
    ],
    "whenNotToUse": [
      "Don't use it for static documentation prose — the stream implies a live generation that is not happening.",
      "Don't nest it inside another card; the hairline well already frames the generated region."
    ],
    "api": [
      {
        "prop": "text",
        "type": "string",
        "description": "Single generated result. Ignored when texts is non-empty."
      },
      {
        "prop": "texts",
        "type": "readonly string[]",
        "description": "Cycle of results Regenerate steps through, wrapping to the first."
      },
      {
        "prop": "title",
        "type": "string",
        "description": "Header label and the card's accessible name.",
        "default": "\"Generated text\""
      },
      {
        "prop": "badgeLabel",
        "type": "string",
        "description": "Header badge text.",
        "default": "\"AI\""
      },
      {
        "prop": "hideBadge",
        "type": "boolean",
        "description": "Hides the header badge.",
        "default": "false"
      },
      {
        "prop": "speed / chunk / startDelay / cursor",
        "type": "—",
        "description": "Forwarded to the streaming body.",
        "default": "StreamingText defaults"
      },
      {
        "prop": "tokenCount",
        "type": "number",
        "description": "Footer token count. Otherwise estimated as ceil(length / 4) for the current text.",
        "default": "derived"
      },
      {
        "prop": "copyLabel / copiedLabel / regenerateLabel",
        "type": "string",
        "description": "Action labels.",
        "default": "\"Copy\" / \"Copied\" / \"Regenerate\""
      },
      {
        "prop": "emptyLabel",
        "type": "string",
        "description": "Placeholder when there is no text; Copy and Regenerate are disabled.",
        "default": "\"Nothing generated yet.\""
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables both actions.",
        "default": "false"
      },
      {
        "prop": "onCopy",
        "type": "(text: string) => void",
        "description": "Fired with the copied text after the clipboard write."
      },
      {
        "prop": "onRegenerate",
        "type": "(index: number, text: string) => void",
        "description": "Fired with the new cycle index and text."
      },
      {
        "prop": "onComplete",
        "type": "() => void",
        "description": "Fired once when the current stream finishes."
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the variant classes."
      }
    ],
    "a11y": [
      "Streaming text region updates inside an accessible prose card; Copy action carries instant feedback.",
      "Collapses progressive character streaming under prefers-reduced-motion: reduce."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generated-list-card",
      "generated-table-card",
      "generated-chart-card"
    ]
  },
  "generation-card": {
    "whenToUse": [
      "Displaying a single generated image/asset with status progress, seed meta, and Upscale/Vary/Download actions.",
      "Rendering selectable outputs inside a custom collection grid."
    ],
    "whenNotToUse": [
      "For non-generative generic cards — use Card or AssetCard."
    ],
    "api": [
      {
        "prop": "prompt",
        "type": "string",
        "description": "Generation prompt text shown under the media well",
        "default": "required"
      },
      {
        "prop": "seed",
        "type": "number \\",
        "description": "—",
        "default": "string"
      },
      {
        "prop": "model",
        "type": "string",
        "description": "Model checkpoint label rendered in footer metadata"
      },
      {
        "prop": "styleLabel",
        "type": "string",
        "description": "Optional style badge shown in the top-left of the frame"
      },
      {
        "prop": "status",
        "type": "\"ready\" \\",
        "description": "\"failed\"",
        "default": "\"loading\" \\"
      },
      {
        "prop": "progress",
        "type": "number",
        "description": "Determinate progress (0–100) shown while status=\"loading\""
      },
      {
        "prop": "tone",
        "type": "\"sky\" \\",
        "description": "\"amber\" \\",
        "default": "\"emerald\" \\"
      },
      {
        "prop": "imageLabel",
        "type": "string",
        "description": "Accessible label / caption tag inside the preview well"
      },
      {
        "prop": "selected",
        "type": "boolean",
        "description": "Highlights the card ring with --brand",
        "default": "false"
      },
      {
        "prop": "onSelect",
        "type": "() => void",
        "description": "Makes the card selectable on click or keyboard activation"
      },
      {
        "prop": "onUpscale",
        "type": "() => void",
        "description": "Upscale action button callback"
      },
      {
        "prop": "onVary",
        "type": "() => void",
        "description": "Vary action button callback"
      },
      {
        "prop": "onDownload",
        "type": "() => void",
        "description": "Download action button callback"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes merged on the root element"
      }
    ],
    "a11y": [
      "Uses semantic button controls for select, Upscale, Vary, and Download actions with clear tooltips/labels and `focus-visible:ring-3`.",
      "Loading state drives real `Progress` semantics (`aria-valuenow`) rather than silent animation."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-grid",
      "upscale-button",
      "variant-grid"
    ]
  },
  "generation-grid": {
    "whenToUse": [
      "Presenting multi-candidate generation batches with inline skeleton loading placeholders.",
      "Wiring shared Upscale, Vary, and Download handlers across cards."
    ],
    "whenNotToUse": [
      "For flat media library browsing without generation status — use AssetGrid or ImageGrid."
    ],
    "api": [
      {
        "prop": "items",
        "type": "GenerationGridItem[]",
        "description": "Items rendered as GenerationCard cells",
        "default": "DEFAULT_GENERATION_GRID_ITEMS"
      },
      {
        "prop": "loadingCount",
        "type": "number",
        "description": "Appends animated skeleton placeholder slots matching queued runs",
        "default": "0"
      },
      {
        "prop": "selectedId",
        "type": "string \\",
        "description": "null",
        "default": "null"
      },
      {
        "prop": "onSelect",
        "type": "(id: string) => void",
        "description": "Fires when a generation card is clicked"
      },
      {
        "prop": "onUpscale",
        "type": "(id: string) => void",
        "description": "Fires from a card's Upscale action with item id"
      },
      {
        "prop": "onVary",
        "type": "(id: string) => void",
        "description": "Fires from a card's Vary action with item id"
      },
      {
        "prop": "onDownload",
        "type": "(id: string) => void",
        "description": "Fires from a card's Download action with item id"
      },
      {
        "prop": "emptyLabel",
        "type": "string",
        "description": "Fallback message when both items and loadingCount are empty",
        "default": "\"No generations yet\""
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes merged on the grid container"
      }
    ],
    "a11y": [
      "Header result count updates in `font-dotmatrix` (`aria-live=\"polite\"`).",
      "Empty and skeleton states collapse motion cleanly under `prefers-reduced-motion`."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "generation-history"
    ]
  },
  "generation-history": {
    "whenToUse": [
      "Listing chronological generation runs with filter chips (All, Done, Running, Failed) and prompt/seed recall."
    ],
    "whenNotToUse": [
      "When thumbnail inspection is the primary goal — use GenerationGrid."
    ],
    "api": [
      {
        "prop": "items",
        "type": "GenerationHistoryItem[]",
        "description": "Historical generation entries (id, prompt, timestamp, model?, seed?, status)",
        "default": "DEFAULT_GENERATION_HISTORY_ITEMS"
      },
      {
        "prop": "selectedId",
        "type": "string \\",
        "description": "—",
        "default": "null"
      },
      {
        "prop": "defaultSelectedId",
        "type": "string \\",
        "description": "null",
        "default": "null"
      },
      {
        "prop": "onSelect",
        "type": "(item: GenerationHistoryItem) => void",
        "description": "Fires with the selected entry to inspect or restore parameters"
      },
      {
        "prop": "filter",
        "type": "\"all\" \\",
        "description": "\"running\" \\",
        "default": "\"done\" \\"
      },
      {
        "prop": "defaultFilter",
        "type": "\"all\" \\",
        "description": "\"running\" \\",
        "default": "\"done\" \\"
      },
      {
        "prop": "onFilterChange",
        "type": "(filter: GenerationHistoryFilter) => void",
        "description": "Fires when status filter chips change"
      },
      {
        "prop": "emptyLabel",
        "type": "string",
        "description": "Shown when filtering yields zero items",
        "default": "\"No matching runs\""
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes on root container"
      }
    ],
    "a11y": [
      "Filter chips use `aria-pressed` semantics and full keyboard focus rings.",
      "Status states combine clear text labels (`Done`, `Running`, `Failed`) with semantic `--rx-*` indicators."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-grid",
      "seed-control"
    ]
  },
  "guidance-slider": {
    "whenToUse": [
      "Tuning classifier-free guidance (CFG) scale with clear Low/High anchors and tabular mono values."
    ],
    "whenNotToUse": [
      "For integer step budgets — use StepsSlider or plain Slider."
    ],
    "api": [
      {
        "prop": "value",
        "type": "number",
        "description": "Controlled guidance scale value"
      },
      {
        "prop": "defaultValue",
        "type": "number",
        "description": "Initial uncontrolled CFG scale",
        "default": "7.5"
      },
      {
        "prop": "onValueChange",
        "type": "(value: number) => void",
        "description": "Fires when slider position changes"
      },
      {
        "prop": "min",
        "type": "number",
        "description": "Minimum scale value",
        "default": "0"
      },
      {
        "prop": "max",
        "type": "number",
        "description": "Maximum scale value",
        "default": "30"
      },
      {
        "prop": "step",
        "type": "number",
        "description": "Step increment along the track",
        "default": "0.5"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables slider dragging and keyboard steps",
        "default": "false"
      },
      {
        "prop": "label",
        "type": "string",
        "description": "Header label paired with the numeric readout",
        "default": "\"Guidance (CFG)\""
      },
      {
        "prop": "lowLabel",
        "type": "string",
        "description": "Anchor caption below track start",
        "default": "\"Low\""
      },
      {
        "prop": "highLabel",
        "type": "string",
        "description": "Anchor caption below track end",
        "default": "\"High\""
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes on root container"
      }
    ],
    "a11y": [
      "Inherits full Base UI `<Slider>` ARIA `role=\"slider\"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and arrow/PageUp/PageDown step behavior.",
      "Tabular numeric readout prevents layout jitter while scrubbing."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "steps-slider",
      "sampler-picker",
      "seed-control"
    ]
  },
  "hero-block": {
    "whenToUse": [
      "Emphasize at most one or two accent words."
    ],
    "whenNotToUse": [
      "Don't use `font-bold` or gradient text on the heading — matte tokens only.",
      "Don't put more than one `HeroBlock` (one `h1`) on a page."
    ],
    "api": [
      {
        "prop": "align",
        "type": "\"left\" \\",
        "description": "\"center\"",
        "default": "\"center\""
      },
      {
        "prop": "eyebrow",
        "type": "ReactNode",
        "description": "Label rendered in an outline Badge with a status dot."
      },
      {
        "prop": "heading",
        "type": "ReactNode",
        "description": "Display heading (h1, semibold).",
        "default": "\"Interfaces engineered for autonomous systems.\""
      },
      {
        "prop": "accentWord",
        "type": "string",
        "description": "Word emphasized in a string heading.",
        "default": "\"autonomous\""
      },
      {
        "prop": "emphasizeAccent",
        "type": "boolean",
        "description": "Toggle the font-emphasis span on accentWord.",
        "default": "true"
      },
      {
        "prop": "description",
        "type": "ReactNode",
        "description": "Muted subcopy paragraph. Pass null to hide.",
        "default": "Default subcopy"
      },
      {
        "prop": "primaryAction",
        "type": "HeroBlockAction \\",
        "description": "{ label: \"Get started\" }",
        "default": "null"
      },
      {
        "prop": "secondaryAction",
        "type": "HeroBlockAction \\",
        "description": "{ label: \"Read the docs\" }",
        "default": "null"
      },
      {
        "prop": "meta",
        "type": "ReactNode",
        "description": "Mono line (font-dotmatrix) under the CTAs."
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Extra content between CTAs and meta."
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes."
      }
    ],
    "a11y": [
      "Semantic `<section>` with a single `<h1>` heading; eyebrow dot is `aria-hidden`.",
      "CTAs are real `Button`s (or anchors via `href`) with visible `focus-visible` rings and full keyboard activation (`Enter` / `Space`).",
      "Mobile (390px): rows stack and CTAs become full-width (`w-full sm:w-auto`, `min-h-11` touch targets).",
      "Motion is an eased `s02-reveal` entrance only; `prefers-reduced-motion` collapses it globally via tokens."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "image-carousel": {
    "whenToUse": [
      "A short generated sequence needs to be stepped through in place.",
      "Results should advance calmly on their own, with a clear manual override."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "images",
        "type": "ImageCarouselItem[]",
        "description": "Slides (src, alt, optional caption / meta).",
        "default": "[]"
      },
      {
        "prop": "index / defaultIndex",
        "type": "number",
        "description": "Controlled / uncontrolled starting slide.",
        "default": "0"
      },
      {
        "prop": "onIndexChange",
        "type": "(index, image) => void",
        "description": "Fired on any navigation."
      },
      {
        "prop": "autoplayMs",
        "type": "number",
        "description": "Advance interval; 0 disables autoplay. Pauses on hover/focus and under reduced motion.",
        "default": "0"
      },
      {
        "prop": "showCaption",
        "type": "boolean",
        "description": "Caption visibility.",
        "default": "true"
      },
      {
        "prop": "aspect",
        "type": "\"video\" \\",
        "description": "\"wide\"",
        "default": "\"standard\" \\"
      }
    ],
    "a11y": [
      "Arrow keys move slides, `Home` / `End` jump to the ends; the region is labelled and slides announce `n of m`.",
      "Inactive slides are inert, so hidden controls cannot be tabbed to.",
      "Autoplay never runs under `prefers-reduced-motion` and pauses while the carousel is hovered or focused."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "image-compare": {
    "whenToUse": [
      "Reviewing a colour pass, retouch, upscale, or regeneration against its source.",
      "Letting a reviewer scrub the exact boundary between two states."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "before / after",
        "type": "ImageCompareSide",
        "description": "src, alt, optional label and CSS filter.",
        "default": "required"
      },
      {
        "prop": "position / defaultPosition",
        "type": "number (0–100)",
        "description": "Controlled / uncontrolled divider position.",
        "default": "50"
      },
      {
        "prop": "onPositionChange",
        "type": "(position) => void",
        "description": "Fired on drag and on slider input."
      },
      {
        "prop": "showLabels",
        "type": "boolean",
        "description": "Before / after badges on the stage.",
        "default": "true"
      },
      {
        "prop": "aspect",
        "type": "\"video\" \\",
        "description": "\"square\"",
        "default": "\"standard\" \\"
      }
    ],
    "a11y": [
      "Dragging on the stage and the slider below it share one value; the slider is fully keyboard operable (arrows, Home, End).",
      "Both image descriptions are provided as text for screen readers; the divider handle itself is decorative.",
      "Live percentage readout is mono text, never conveyed by position alone."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "image-editor-bar": {
    "whenToUse": [
      "A canvas or preview needs an editing toolstrip without owning the adjustment maths.",
      "Tools mix modes (crop, brightness panels) with one-shot transforms (rotate, flip)."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "tools",
        "type": "ImageEditorTool[]",
        "description": "Tools (id, label, optional toggle, disabled, shortcut).",
        "default": "built-in set"
      },
      {
        "prop": "activeTool / defaultActiveTool",
        "type": "string \\",
        "description": "null",
        "default": "null"
      },
      {
        "prop": "onActiveToolChange",
        "type": "(toolId, tool) => void",
        "description": "Fires only for toggle tools."
      },
      {
        "prop": "onToolAction",
        "type": "(toolId) => void",
        "description": "Fires for every press, including rotate / flip."
      },
      {
        "prop": "onReset / onApply",
        "type": "() => void",
        "description": "End actions; applyLabel renames Apply."
      },
      {
        "prop": "showApply / showReset",
        "type": "boolean",
        "description": "End-action visibility.",
        "default": "true"
      },
      {
        "prop": "density",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"compact\""
      }
    ],
    "a11y": [
      "`role=\"toolbar\"` with arrow-key movement between tools; every tool is also a normal `Tab` stop.",
      "Toggle tools expose `aria-pressed`; icon-only widths still carry the full `aria-label`, and tooltips name the tool on hover/focus.",
      "Text labels appear from the medium breakpoint up, so the bar stays usable at 390px without overflow."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "image-grid": {
    "whenToUse": [
      "Picking a winning candidate from a batch of generations.",
      "Browsing attachments or reference images where selection drives the next step."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "images",
        "type": "ImageGridItem[]",
        "description": "Tiles (id, src, alt, optional caption).",
        "default": "[]"
      },
      {
        "prop": "columns",
        "type": "2 \\",
        "description": "4",
        "default": "3 \\"
      },
      {
        "prop": "aspect",
        "type": "\"square\" \\",
        "description": "\"video\"",
        "default": "\"standard\" \\"
      },
      {
        "prop": "multiple",
        "type": "boolean",
        "description": "false makes selection single-choice.",
        "default": "true"
      },
      {
        "prop": "selectedIds / defaultSelectedIds",
        "type": "string[]",
        "description": "Controlled / uncontrolled selection.",
        "default": "[]"
      },
      {
        "prop": "onSelectionChange",
        "type": "(ids, images) => void",
        "description": "Fired on tile toggle and on Clear."
      }
    ],
    "a11y": [
      "Each tile is a real button with `aria-pressed`; selection is announced in text and by the check mark, never colour alone.",
      "The selected count is a polite live region.",
      "Tiles are reachable in visual order with `Tab`; focus rings stay visible."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "image-preview": {
    "whenToUse": [
      "One result needs a closer look: generated image, attachment, or a reviewed plate.",
      "A small set (2–8) needs stepping through without opening a dialog."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "images",
        "type": "ImagePreviewItem[]",
        "description": "Images to step through (src, alt, optional caption / meta).",
        "default": "[]"
      },
      {
        "prop": "index / defaultIndex",
        "type": "number",
        "description": "Controlled / uncontrolled starting slide.",
        "default": "0"
      },
      {
        "prop": "onIndexChange",
        "type": "(index, image) => void",
        "description": "Fired on prev, next, dot, or keyboard navigation."
      },
      {
        "prop": "showCaption / showCounter",
        "type": "boolean",
        "description": "Caption row and mono counter visibility.",
        "default": "true"
      },
      {
        "prop": "zoomable",
        "type": "boolean",
        "description": "Zoom toggle and click-to-zoom on the media.",
        "default": "true"
      },
      {
        "prop": "aspect",
        "type": "\"video\" \\",
        "description": "\"square\" \\",
        "default": "\"standard\" \\"
      },
      {
        "prop": "tone",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      }
    ],
    "a11y": [
      "The preview is a labelled region; arrow keys move between images, `+` / `-` zoom, `0` resets.",
      "Icon buttons carry aria-labels; the counter is real text, so position is never colour-only.",
      "Zoom honours `prefers-reduced-motion` (transition collapses)."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "image-tools": {
    "whenToUse": [
      "A generated image needs a quick grade before it is accepted, exported, or compared.",
      "The exact filter string should be visible and reusable (`buildImageFilter`)."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "src / alt",
        "type": "string",
        "description": "Preview image.",
        "default": "required"
      },
      {
        "prop": "adjustments / defaultAdjustments",
        "type": "ImageToolsAdjustments",
        "description": "Controlled / uncontrolled values (brightness, contrast, saturation 0–200%, blur 0–20px).",
        "default": "100 / 100 / 100 / 0"
      },
      {
        "prop": "onAdjustmentsChange",
        "type": "(adjustments, filter) => void",
        "description": "Fired on every slider, preset, or reset."
      },
      {
        "prop": "onApply",
        "type": "(adjustments, filter) => void",
        "description": "Fired by the Apply button."
      },
      {
        "prop": "showPresets / showReadout",
        "type": "boolean",
        "description": "Preset row and filter-string badge visibility.",
        "default": "true"
      },
      {
        "prop": "aspect",
        "type": "\"video\" \\",
        "description": "\"square\"",
        "default": "\"standard\" \\"
      }
    ],
    "a11y": [
      "Every slider is labelled by its visible text label and operable with arrow keys; deviated controls get a per-control reset button.",
      "The filter readout is real mono text, so the current grade is never position-only.",
      "Filter transitions collapse under `prefers-reduced-motion`."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "inpaint-canvas": {
    "whenToUse": [
      "Generative inpainting and retouch flows where the user paints the area to regenerate."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Surface label",
        "default": "\"Inpaint mask\""
      },
      {
        "prop": "brushSize",
        "type": "number",
        "description": "Brush diameter in px",
        "default": "44"
      },
      {
        "prop": "hardness",
        "type": "number",
        "description": "Mask edge hardness, 0–100",
        "default": "80"
      },
      {
        "prop": "eraser",
        "type": "boolean",
        "description": "Dragging removes strokes",
        "default": "false"
      },
      {
        "prop": "onApply",
        "type": "(strokes) => void",
        "description": "Fired on Apply with painted strokes"
      },
      {
        "prop": "onClear",
        "type": "() => void",
        "description": "Fired after Clear"
      },
      {
        "prop": "onStrokeCountChange",
        "type": "(count) => void",
        "description": "Fired when the count changes"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Base artwork under the mask",
        "default": "placeholder"
      }
    ],
    "a11y": [
      "The stage is a labelled surface (`role=\"img\"`) with a text hint; stroke count and brush coordinates are real text, never colour alone.",
      "Clear and Apply are native buttons with visible focus rings; both disable when no strokes exist.",
      "Pointer painting works with mouse or touch (`touch-none`); reduced-motion disables the brush fade transition."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "layout-card": {
    "whenToUse": [
      "Keep `name` short and pattern-specific so a row of presets scans quickly.",
      "Control `selected` from the picker state when several cards share one selection."
    ],
    "whenNotToUse": [
      "Don't put live content, links, or buttons inside the wireframe — it is a structural preview only.",
      "Don't use it as a generic content card; use `Card` or the artifact components instead."
    ],
    "api": [
      {
        "prop": "name",
        "type": "string",
        "description": "Required. Layout preset name, shown as the card title and used in the preview's accessible label."
      },
      {
        "prop": "description",
        "type": "string",
        "description": "Optional supporting line under the name (two lines max)."
      },
      {
        "prop": "pattern",
        "type": "\"hero-left\" \\",
        "description": "\"split\" \\",
        "default": "\"hero-center\" \\"
      },
      {
        "prop": "breakpoint",
        "type": "string",
        "description": "Dotmatrix breakpoint meta. Pass \"\" to hide the badge.",
        "default": "pattern default"
      },
      {
        "prop": "selected",
        "type": "boolean",
        "description": "Controlled selected state; pair with onSelect."
      },
      {
        "prop": "defaultSelected",
        "type": "boolean",
        "description": "Initial selected state when uncontrolled.",
        "default": "false"
      },
      {
        "prop": "onSelect",
        "type": "(pattern) => void",
        "description": "Fires with the active pattern when the select button is activated."
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables the select button and dims the card.",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"sm\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes."
      }
    ],
    "a11y": [
      "Selection control uses explicit accessible button labeling (e.g. `Select <name> layout`) and visible focus rings.",
      "Selected wireframe state pairs border highlight with real status text — never color alone."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "block-builder",
      "section-block",
      "feature-block"
    ]
  },
  "mask-editor": {
    "whenToUse": [
      "Reviewing or refining a painted mask (see Inpaint canvas) before applying it."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "mode / defaultMode",
        "type": "\"original\" \\",
        "description": "\"overlay\"",
        "default": "\"mask\" \\"
      },
      {
        "prop": "opacity / defaultOpacity",
        "type": "number",
        "description": "Overlay opacity, 0–100",
        "default": "65"
      },
      {
        "prop": "inverted / defaultInverted",
        "type": "boolean",
        "description": "Swap masked/unmasked areas",
        "default": "false"
      },
      {
        "prop": "coverage",
        "type": "number",
        "description": "Mask coverage percent (Progress)",
        "default": "34"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Base artwork in the preview"
      }
    ],
    "a11y": [
      "Mode buttons are a labelled toggle group with pressed state; opacity is a labelled slider with a mono readout.",
      "Invert is a labelled Switch; the mode badge repeats state in text.",
      "The opacity slider disables in mask-only mode, where the mask is shown at full strength."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "media-card": {
    "whenToUse": [
      "Control `playing` (via `media-grid`/`media-row`) when only one item may play at a time."
    ],
    "whenNotToUse": [
      "Don't fake playback progress here — use `video-card` for watched percentage."
    ],
    "api": [
      {
        "prop": "media",
        "type": "MediaItem",
        "description": "{ id, title, src?, duration?, durationSeconds?, meta?, creator?, creatorInitials? }"
      },
      {
        "prop": "playing",
        "type": "boolean",
        "description": "Controlled play state; omit for a self-toggling card"
      },
      {
        "prop": "onPlayToggle",
        "type": "(media, playing) => void",
        "description": "Fired with the next state"
      },
      {
        "prop": "variant",
        "type": "default \\",
        "description": "default",
        "default": "quiet"
      },
      {
        "prop": "size",
        "type": "sm \\",
        "description": "default",
        "default": "default"
      }
    ],
    "a11y": [
      "The overlay is a real button with `aria-pressed` and a `Play`/`Pause <title>` label that updates with state.",
      "Playing also shows a text `PLAYING` badge — state is never colour alone.",
      "Duration, creator initials and meta are real text in dotmatrix; the thumbnail itself is decorative.",
      "A missing/unloadable `src` renders a muted thumb with the video glyph, so layout never breaks offline."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "media-grid": {
    "whenToUse": [
      "Control `playingId` when playback must sync with an external player."
    ],
    "whenNotToUse": [
      "Don't use a grid for a long rail — use `media-row` for horizontal browsing."
    ],
    "api": [
      {
        "prop": "items",
        "type": "MediaItem[]",
        "description": "Media to render (see media-card)"
      },
      {
        "prop": "playingId / defaultPlayingId",
        "type": "string \\",
        "description": "null",
        "default": "null"
      },
      {
        "prop": "onPlayingChange",
        "type": "(id, media, playing) => void",
        "description": "Fired on every play/pause"
      },
      {
        "prop": "title",
        "type": "string",
        "description": "Optional header with count/playing badge"
      },
      {
        "prop": "emptyTitle / emptyDescription",
        "type": "string",
        "description": "Empty-state copy",
        "default": "No media yet"
      },
      {
        "prop": "size",
        "type": "sm \\",
        "description": "lg",
        "default": "default \\"
      }
    ],
    "a11y": [
      "Single-play is enforced in state, so only one card ever announces `aria-pressed=true` at a time.",
      "The header badge announces `1 playing` via a polite live region.",
      "Cards keep their labelled play/pause buttons and focus rings at every breakpoint."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "media-row": {
    "whenToUse": [
      "Keep rails short (a handful of items) — long libraries belong in `media-grid`."
    ],
    "whenNotToUse": [
      "Don't hide the arrows on touch devices; the rail itself scrolls natively there."
    ],
    "api": [
      {
        "prop": "items",
        "type": "MediaItem[]",
        "description": "Media to render (see media-card)"
      },
      {
        "prop": "playingId / defaultPlayingId",
        "type": "string \\",
        "description": "null",
        "default": "null"
      },
      {
        "prop": "onPlayingChange",
        "type": "(id, media, playing) => void",
        "description": "Fired on every play/pause"
      },
      {
        "prop": "title",
        "type": "string",
        "description": "Optional rail heading (also the region label)"
      },
      {
        "prop": "emptyTitle / emptyDescription",
        "type": "string",
        "description": "Empty-state copy",
        "default": "No media yet"
      },
      {
        "prop": "size",
        "type": "sm \\",
        "description": "default",
        "default": "default"
      }
    ],
    "a11y": [
      "Arrows are labelled buttons that disable at the ends of the rail; scrolling uses instant steps under `prefers-reduced-motion`.",
      "The rail is a labelled, focusable region, so keyboard users can scroll it directly; every card keeps its own play button.",
      "Only one card plays at a time; play state is announced by `aria-pressed` plus the text PLAYING badge."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "model-picker-gen": {
    "whenToUse": [
      "Selecting generative checkpoints while surfacing checkpoint size, minimum VRAM, and budget warnings."
    ],
    "whenNotToUse": [
      "For general LLM dropdown selection — use Select or Combobox."
    ],
    "api": [
      {
        "prop": "options",
        "type": "ModelPickerGenOption[]",
        "description": "Model list (id, label, provider?, sizeGb, vramGb)",
        "default": "DEFAULT_MODEL_OPTIONS"
      },
      {
        "prop": "value",
        "type": "string",
        "description": "Controlled selected checkpoint id"
      },
      {
        "prop": "defaultValue",
        "type": "string",
        "description": "Initial uncontrolled checkpoint id",
        "default": "first option id"
      },
      {
        "prop": "onValueChange",
        "type": "(id: string) => void",
        "description": "Fires when another model card is chosen"
      },
      {
        "prop": "vramBudgetGb",
        "type": "number",
        "description": "Flags options where option.vramGb > vramBudgetGb with EXCEEDS BUDGET"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables all checkpoint choices",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes on root radiogroup"
      }
    ],
    "a11y": [
      "Renders semantic `role=\"radiogroup\"` with `role=\"radio\"` options and visible `--brand` active ring.",
      "VRAM warnings combine text badges (`EXCEEDS BUDGET`) with `--rx-amber` / `--rx-rose` telemetry cues so state never relies on color alone."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "sampler-picker",
      "style-picker",
      "upscale-button"
    ]
  },
  "page-builder-bar": {
    "whenToUse": [
      "Visual page/site builders and editor shells that need device preview, zoom, history, preview mode and publishing in one sticky top bar."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Page title; truncates instead of overflowing",
        "default": "\"Untitled page\""
      },
      {
        "prop": "device / defaultDevice",
        "type": "\"desktop\" \\",
        "description": "\"mobile\"",
        "default": "\"tablet\" \\"
      },
      {
        "prop": "onDeviceChange",
        "type": "(device) => void",
        "description": "Device selection callback"
      },
      {
        "prop": "zoom / defaultZoom",
        "type": "50 \\",
        "description": "100 \\",
        "default": "75 \\"
      },
      {
        "prop": "onZoomChange",
        "type": "(zoom) => void",
        "description": "Zoom selection callback"
      },
      {
        "prop": "canUndo / canRedo",
        "type": "boolean",
        "description": "Enable the undo/redo icon buttons",
        "default": "false"
      },
      {
        "prop": "onUndo / onRedo",
        "type": "callbacks",
        "description": "History callbacks"
      },
      {
        "prop": "preview / defaultPreview",
        "type": "boolean",
        "description": "Preview-mode switch",
        "default": "false"
      },
      {
        "prop": "onPreviewChange",
        "type": "(preview) => void",
        "description": "Preview toggle callback"
      },
      {
        "prop": "publishState / defaultPublishState",
        "type": "\"idle\" \\",
        "description": "\"published\"",
        "default": "\"publishing\" \\"
      },
      {
        "prop": "onPublish / onPublishStateChange",
        "type": "callbacks",
        "description": "Publish callbacks"
      },
      {
        "prop": "publishDelayMs",
        "type": "number",
        "description": "Time spent in publishing",
        "default": "1200"
      },
      {
        "prop": "saveState / defaultSaveState",
        "type": "\"saved\" \\",
        "description": "\"unsaved\" \\",
        "default": "\"saving\" \\"
      },
      {
        "prop": "savedAt",
        "type": "string",
        "description": "Time shown beside a saved status",
        "default": "\"12:04\""
      },
      {
        "prop": "variant / size",
        "type": "cva variants",
        "description": "Bar chrome: \"default\" \\",
        "default": "\"default\""
      }
    ],
    "a11y": [
      "`role=\"toolbar\"` with an aria-label; the device toggle is a labelled toggle group, zoom is a labelled select, and the Preview switch is labelled by its `previewLabel`.",
      "Undo, redo and device controls are icon buttons with `aria-label`s; undo/redo disable from `canUndo`/`canRedo`.",
      "Save status and the publish button announce changes politely (`aria-live`); the publishing spinner collapses under `prefers-reduced-motion`.",
      "The bar wraps on narrow screens — at 390px the title truncates and the clusters stack without causing page overflow."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "preset-card": {
    "whenToUse": [
      "Control `applied` when only one preset may be active at a time, and park deletions behind an undo affordance in the consumer.",
      "Pass `onDuplicate`/`onDelete` only when the library supports those operations — absent handlers hide the buttons."
    ],
    "whenNotToUse": [
      "Don't overload `parameters` with long prose; each row is a compact label/value pair."
    ],
    "api": [
      {
        "prop": "name",
        "type": "string",
        "description": "Preset name in the header; also names the actions"
      },
      {
        "prop": "badge",
        "type": "string",
        "description": "Short badge label next to the name, e.g. \"Portrait\""
      },
      {
        "prop": "model",
        "type": "string",
        "description": "Model shown first in the dotmatrix meta line"
      },
      {
        "prop": "steps",
        "type": "number",
        "description": "Rendered as STEPS <n> in the meta line"
      },
      {
        "prop": "guidance",
        "type": "number \\",
        "description": "—",
        "default": "string"
      },
      {
        "prop": "sampler",
        "type": "string",
        "description": "Rendered as SAMPLER <name> in the meta line"
      },
      {
        "prop": "parameters",
        "type": "PresetParameter[]",
        "description": "Mini rows ({ label, value }) in the muted well"
      },
      {
        "prop": "applied",
        "type": "boolean",
        "description": "Controlled applied state; pair with onApply"
      },
      {
        "prop": "defaultApplied",
        "type": "boolean",
        "description": "Initial applied state when uncontrolled",
        "default": "false"
      },
      {
        "prop": "onApply",
        "type": "(applied: boolean) => void",
        "description": "Called with the next value when the apply button toggles"
      },
      {
        "prop": "enabled",
        "type": "boolean",
        "description": "Controlled switch state; pair with onEnabledChange"
      },
      {
        "prop": "defaultEnabled",
        "type": "boolean",
        "description": "Initial switch state when uncontrolled",
        "default": "true"
      },
      {
        "prop": "onEnabledChange",
        "type": "(enabled: boolean) => void",
        "description": "Called when the switch toggles"
      },
      {
        "prop": "toggleLabel",
        "type": "string",
        "description": "Visible label for the switch row",
        "default": "\"Enabled\""
      },
      {
        "prop": "applyLabel",
        "type": "string",
        "description": "Apply button label",
        "default": "\"Apply\""
      },
      {
        "prop": "appliedLabel",
        "type": "string",
        "description": "Button and badge label while applied",
        "default": "\"Applied\""
      },
      {
        "prop": "onDuplicate",
        "type": "() => void",
        "description": "When provided, renders a duplicate icon button"
      },
      {
        "prop": "onDelete",
        "type": "() => void",
        "description": "When provided, renders a delete icon button"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables the apply button, switch, and actions",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"muted\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Extra content below the parameter rows"
      }
    ],
    "a11y": [
      "Apply is a toggle button (`aria-pressed`) with a preset-specific accessible name, so keyboard and screen-reader users hear the preset and its state.",
      "The switch carries a preset-specific `aria-label` (\"Auto-apply for Portrait soft preset\") and announces on/off.",
      "Duplicate and delete are icon buttons with preset-specific `aria-label`s and visible focus rings.",
      "Meta and parameter values use dotmatrix type as data, never as the only carrier of meaning — labels stay in body type."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "pricing-block": {
    "whenToUse": [
      "Keep `yearlyPrice` as a monthly equivalent and say so in copy.",
      "Highlight at most one plan; extra highlights dilute the signal."
    ],
    "whenNotToUse": [
      "Don't put prices in the feature list — they belong in the dotmatrix slot.",
      "Don't use `font-bold` or palette colours inside plan copy."
    ],
    "api": [
      {
        "prop": "title",
        "type": "ReactNode",
        "description": "Section heading",
        "default": "\"Simple, transparent pricing\""
      },
      {
        "prop": "description",
        "type": "ReactNode",
        "description": "Copy under the heading",
        "default": "supporting copy"
      },
      {
        "prop": "plans",
        "type": "PricingPlan[]",
        "description": "Plan columns",
        "default": "Starter / Pro / Team"
      },
      {
        "prop": "period / defaultPeriod",
        "type": "\"monthly\" \\",
        "description": "\"monthly\"",
        "default": "\"yearly\""
      },
      {
        "prop": "onPeriodChange",
        "type": "(period) => void",
        "description": "Called when the switch flips"
      },
      {
        "prop": "selectedPlanId / defaultSelectedPlanId",
        "type": "string",
        "description": "Controlled / initial selection",
        "default": "highlighted plan"
      },
      {
        "prop": "onPlanSelect",
        "type": "(planId, plan) => void",
        "description": "Called when a plan CTA is activated"
      },
      {
        "prop": "monthlyLabel / yearlyLabel",
        "type": "string",
        "description": "Toggle labels",
        "default": "\"Monthly\" / \"Yearly\""
      },
      {
        "prop": "yearlySavingsLabel",
        "type": "string",
        "description": "Dotmatrix badge beside Yearly, e.g. \"Save 20%\""
      },
      {
        "prop": "currency",
        "type": "string",
        "description": "Default currency prefix (per-plan override exists)",
        "default": "\"$\""
      },
      {
        "prop": "showPeriodToggle",
        "type": "boolean",
        "description": "Hide the billing switch",
        "default": "true"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"panel\""
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Footer note below the grid"
      }
    ],
    "a11y": [
      "Billing cycle toggle exposes `aria-pressed` / `Switch` semantics and announces yearly savings clearly.",
      "Tier comparison lists preserve semantic headings and clear button labels per plan."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "cta-block",
      "feature-block",
      "testimonial-block"
    ]
  },
  "prompt-gallery": {
    "whenToUse": [
      "Curating copyable, filterable starting prompts organized by style or domain category."
    ],
    "whenNotToUse": [
      "When prompts contain editable `{variable}` slots — use TemplateGallery or TemplateCard."
    ],
    "api": [
      {
        "prop": "items",
        "type": "PromptGalleryItem[]",
        "description": "Prompt entries (id, prompt, category, uses?, author?)",
        "default": "DEFAULT_PROMPT_GALLERY_ITEMS"
      },
      {
        "prop": "value",
        "type": "string",
        "description": "Controlled active category filter (\"All\" or category name)"
      },
      {
        "prop": "defaultValue",
        "type": "string",
        "description": "Initial active filter when uncontrolled",
        "default": "\"All\""
      },
      {
        "prop": "onValueChange",
        "type": "(category: string) => void",
        "description": "Fires when a category filter chip is clicked"
      },
      {
        "prop": "onUse",
        "type": "(item: PromptGalleryItem) => void",
        "description": "Primary action button handler on a prompt card"
      },
      {
        "prop": "onCopy",
        "type": "(item: PromptGalleryItem) => void",
        "description": "Copy action button handler with instant feedback"
      },
      {
        "prop": "emptyLabel",
        "type": "string",
        "description": "Empty fallback text when filter yields no items",
        "default": "\"No prompts found\""
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes on root wrapper"
      }
    ],
    "a11y": [
      "Category filter pills use `aria-pressed` semantics and full keyboard focus rings.",
      "Copy and Use buttons preserve distinct accessible labels per prompt card."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "template-gallery",
      "generation-card"
    ]
  },
  "sampler-picker": {
    "whenToUse": [
      "Comparing diffusion sampling schedulers with speed telemetry badges (Fast, Balanced, Precise)."
    ],
    "whenNotToUse": [
      "For short 2-3 option toggles — use SegmentedControl."
    ],
    "api": [
      {
        "prop": "options",
        "type": "SamplerPickerOption[]",
        "description": "Samplers (id, label, description, speed?)",
        "default": "DEFAULT_SAMPLER_OPTIONS"
      },
      {
        "prop": "value",
        "type": "string",
        "description": "Controlled active sampler id"
      },
      {
        "prop": "defaultValue",
        "type": "string",
        "description": "Initial selected sampler id",
        "default": "\"dpm2m-karras\""
      },
      {
        "prop": "onValueChange",
        "type": "(id: string) => void",
        "description": "Fires when another sampler row is chosen"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables all sampler choices",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes on the radiogroup container"
      }
    ],
    "a11y": [
      "Exposes `role=\"radiogroup\"` and `role=\"radio\"` items with `aria-checked` state.",
      "Speed badges remain plain readable text (`Fast`, `Balanced`, `Precise`) alongside semantic telemetry hues."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "model-picker-gen",
      "steps-slider",
      "guidance-slider"
    ]
  },
  "scene-card": {
    "whenToUse": [
      "Scene inventories in script, storyboard and video-generation tools."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "location",
        "type": "string",
        "description": "Scene location label",
        "default": "required"
      },
      {
        "prop": "timeLabel",
        "type": "string",
        "description": "Mono time label, e.g. 08:42 — MORNING",
        "default": "required"
      },
      {
        "prop": "sceneLabel",
        "type": "string",
        "description": "e.g. SCENE 04"
      },
      {
        "prop": "timeOfDay",
        "type": "\"day\" \\",
        "description": "\"dawn\" \\",
        "default": "\"night\" \\"
      },
      {
        "prop": "characters",
        "type": "SceneCharacter[]",
        "description": "Avatar stack (first 3 + count)",
        "default": "[]"
      },
      {
        "prop": "status",
        "type": "SceneCardStatus",
        "description": "Status badge",
        "default": "\"planned\""
      },
      {
        "prop": "progress",
        "type": "number",
        "description": "Completion 0–100 (Progress bar)"
      },
      {
        "prop": "actionLabel / onAction",
        "type": "string / callback",
        "description": "Footer action",
        "default": "\"Open scene\""
      }
    ],
    "a11y": [
      "Avatars use labelled fallbacks and an overflow count; names are also written as text beside the stack.",
      "Status is text plus a dot; the progress label and value are mono text, not colour alone.",
      "The footer action is a native button with a visible focus ring."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "schema-builder": {
    "whenToUse": [
      "Keep `id`s stable when you transform the array — reordering is keyed by",
      "Validate and normalise names in your `onChange` handler if your backend"
    ],
    "whenNotToUse": [
      "Don't use a single shared `value` array for two builders; each editor owns"
    ],
    "api": [
      {
        "prop": "value",
        "type": "SchemaField[]",
        "description": "Controlled field list"
      },
      {
        "prop": "defaultValue",
        "type": "SchemaField[]",
        "description": "Initial fields when uncontrolled",
        "default": "DEFAULT_SCHEMA_FIELDS"
      },
      {
        "prop": "onChange",
        "type": "(fields: SchemaField[]) => void",
        "description": "Called with the next field list after every edit"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables every row control and the add-field button",
        "default": "false"
      },
      {
        "prop": "addLabel",
        "type": "string",
        "description": "Label for the add-field button",
        "default": "\"Add field\""
      },
      {
        "prop": "emptyLabel",
        "type": "string",
        "description": "Message shown when there are no fields",
        "default": "\"No fields yet…\""
      },
      {
        "prop": "variant / size",
        "type": "\"default\" \\",
        "description": "\"md\"",
        "default": "\"quiet\" / \"sm\" \\"
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes"
      }
    ],
    "a11y": [
      "Every control is labelled: name inputs, type selects, required switches, and",
      "Move buttons are disabled at the first/last row and every control is",
      "The footer readout is a labelled region (`Generated schema readout`) whose",
      "Motion is limited to short eased hover transitions that collapse under"
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "script-card": {
    "whenToUse": [
      "Script, storyboard and video-generation pipelines that show written scenes."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "sceneHeading",
        "type": "string",
        "description": "Slugline, e.g. INT. STUDIO — NIGHT",
        "default": "required"
      },
      {
        "prop": "lines",
        "type": "ScriptLine[]",
        "description": "Speaker, direction and dialogue",
        "default": "required"
      },
      {
        "prop": "runtime",
        "type": "string",
        "description": "Mono runtime, e.g. 02:40"
      },
      {
        "prop": "status",
        "type": "\"draft\" \\",
        "description": "\"ready\" \\",
        "default": "\"review\" \\"
      },
      {
        "prop": "shotCount",
        "type": "number",
        "description": "Planned shots"
      },
      {
        "prop": "actionLabel / onAction",
        "type": "string / callback",
        "description": "Footer action",
        "default": "\"Open script\""
      }
    ],
    "a11y": [
      "Status is text plus a dot, never colour alone; the shooting dot pulses only under `motion-safe`.",
      "Speakers use the mono face; directions use the italic emphasis face.",
      "The footer action is a native button with a visible focus ring."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "section-block": {
    "whenToUse": [
      "Compose real blocks as children rather than styling the wrapper into a card.",
      "Alternate `surface` only to separate neighbouring sections, not for decoration."
    ],
    "whenNotToUse": [
      "Don't pass another heading element inside `heading` — pass text or inline nodes so the rendered `h2` stays valid.",
      "Don't rely on `sectionId` as the anchor — use the native `id` prop for targets and `sectionId` for the visible dotmatrix label."
    ],
    "api": [
      {
        "prop": "eyebrow",
        "type": "ReactNode",
        "description": "Dotmatrix uppercase micro-label above the heading"
      },
      {
        "prop": "heading",
        "type": "ReactNode",
        "description": "Heading slot, rendered inside an h2"
      },
      {
        "prop": "description",
        "type": "ReactNode",
        "description": "Supporting copy below the heading"
      },
      {
        "prop": "actions",
        "type": "ReactNode",
        "description": "Optional header actions (e.g. a CTA)"
      },
      {
        "prop": "sectionId",
        "type": "string",
        "description": "Dotmatrix identifier rendered verbatim, e.g. \"01\""
      },
      {
        "prop": "align",
        "type": "\"start\" \\",
        "description": "\"start\"",
        "default": "\"center\""
      },
      {
        "prop": "surface",
        "type": "\"default\" \\",
        "description": "\"accent\"",
        "default": "\"muted\" \\"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Composable content area below the header"
      },
      {
        "prop": "id / className",
        "type": "string",
        "description": "Native section attributes, merged after component classes"
      }
    ],
    "a11y": [
      "Renders a semantic `<section>`; the `heading` slot is an `h2`, so keep heading order sensible on the page.",
      "The wrapper adds no interactive elements and no keyboard contract of its own — content placed inside (buttons, links) keeps its own focus-visible rings.",
      "Colour transitions ease with `--ease-snappy` and collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`).",
      "Layout is fluid: padding tightens on small screens and the header wraps, so it stays usable at 390px and at 320px."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "seed-control": {
    "whenToUse": [
      "Reproducing deterministic generation runs with manual numeric entry, dice roll, and lock state."
    ],
    "whenNotToUse": [
      "For generic numeric steppers — use NumberInput."
    ],
    "api": [
      {
        "prop": "value",
        "type": "number",
        "description": "Controlled integer seed"
      },
      {
        "prop": "defaultValue",
        "type": "number",
        "description": "Initial uncontrolled seed",
        "default": "random 6-digit seed"
      },
      {
        "prop": "onValueChange",
        "type": "(seed: number) => void",
        "description": "Fires on typed input or randomize click"
      },
      {
        "prop": "locked",
        "type": "boolean",
        "description": "Controlled seed-lock state (disables randomize rolling)"
      },
      {
        "prop": "defaultLocked",
        "type": "boolean",
        "description": "Initial uncontrolled lock state",
        "default": "false"
      },
      {
        "prop": "onLockedChange",
        "type": "(locked: boolean) => void",
        "description": "Fires when lock switch/button toggles"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables numeric input, roll button, and lock toggle",
        "default": "false"
      },
      {
        "prop": "label",
        "type": "string",
        "description": "Field label above the input group",
        "default": "\"Seed\""
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes on root container"
      }
    ],
    "a11y": [
      "Numeric field renders in `font-dotmatrix` tabular digits (`inputMode=\"numeric\"`).",
      "Randomize button and lock toggle carry explicit `aria-label` / `aria-pressed` states and lock stops random rolls when active."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "variant-grid",
      "generation-history"
    ]
  },
  "steps-slider": {
    "whenToUse": [
      "Adjusting inference iteration budgets (`1–100`) with instant tabular dotmatrix feedback."
    ],
    "whenNotToUse": [
      "For float CFG weighting — use GuidanceSlider."
    ],
    "api": [
      {
        "prop": "value",
        "type": "number",
        "description": "Controlled step count"
      },
      {
        "prop": "defaultValue",
        "type": "number",
        "description": "Initial uncontrolled step count",
        "default": "28"
      },
      {
        "prop": "onValueChange",
        "type": "(value: number) => void",
        "description": "Fires as step count changes"
      },
      {
        "prop": "min",
        "type": "number",
        "description": "Minimum inference steps",
        "default": "1"
      },
      {
        "prop": "max",
        "type": "number",
        "description": "Maximum inference steps",
        "default": "100"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables slider input",
        "default": "false"
      },
      {
        "prop": "label",
        "type": "string",
        "description": "Header label beside numeric readout",
        "default": "\"Steps\""
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes on root container"
      }
    ],
    "a11y": [
      "Built on Base UI `<Slider>` with full keyboard step (`ArrowLeft` / `ArrowRight`) support and accessible `aria-label`.",
      "Value displays cleanly in tabular monospace numerals (`font-dotmatrix`)."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "guidance-slider",
      "sampler-picker"
    ]
  },
  "storyboard-board": {
    "whenToUse": [
      "Storyboarding, shot planning and video-generation sequencing."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "shots / defaultShots",
        "type": "StoryboardShot[]",
        "description": "Controlled or initial shots",
        "default": "[]"
      },
      {
        "prop": "selectedId / defaultSelectedId",
        "type": "string \\",
        "description": "null",
        "default": "null"
      },
      {
        "prop": "onSelectShot",
        "type": "(shot) => void",
        "description": "Fired when a panel is clicked"
      },
      {
        "prop": "onAddShot",
        "type": "(shot) => void",
        "description": "Fired with the appended shot"
      },
      {
        "prop": "onShotsChange",
        "type": "(shots) => void",
        "description": "Fired for uncontrolled boards"
      },
      {
        "prop": "hideAddShot",
        "type": "boolean",
        "description": "Hide the dashed cell",
        "default": "false"
      }
    ],
    "a11y": [
      "Panels are native buttons with `aria-pressed` and a spoken label (\"Shot 2: Mara enters\"); selection is a brand ring plus pressed state, not colour alone.",
      "Arrows and frame artwork are decorative; shot count and total runtime appear as mono badges.",
      "The add-shot cell is a labelled button with a dashed border and visible focus ring."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "style-card": {
    "whenToUse": [
      "Picking one visual preset for an image or video generation run.",
      "Browsing a gallery of prompt styles where the palette and prompt matter at a glance."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "name",
        "type": "string",
        "description": "Style preset name (required)."
      },
      {
        "prop": "descriptor",
        "type": "string",
        "description": "One-line descriptor under the name, clamped to two lines."
      },
      {
        "prop": "badge",
        "type": "string",
        "description": "Small dotmatrix label next to the name, e.g. Popular."
      },
      {
        "prop": "swatches",
        "type": "StyleSwatchInput[]",
        "description": "Token names or { token, label } entries for the strip.",
        "default": "brand-led strip"
      },
      {
        "prop": "prompt",
        "type": "string",
        "description": "Prompt text, shown truncated in mono and copied verbatim."
      },
      {
        "prop": "selected",
        "type": "boolean",
        "description": "Controlled selected state; shows the brand ring."
      },
      {
        "prop": "defaultSelected",
        "type": "boolean",
        "description": "Initial state when uncontrolled.",
        "default": "false"
      },
      {
        "prop": "onSelectedChange",
        "type": "(selected: boolean) => void",
        "description": "Called when the apply button toggles."
      },
      {
        "prop": "onCopyPrompt",
        "type": "(prompt: string) => void",
        "description": "Called after the copy button runs."
      },
      {
        "prop": "applyLabel / selectedLabel",
        "type": "string",
        "description": "Apply-button labels.",
        "default": "Apply / Applied"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables apply and copy actions.",
        "default": "false"
      },
      {
        "prop": "meta",
        "type": "string",
        "description": "Dotmatrix meta text beside the apply button, e.g. 16:9."
      },
      {
        "prop": "variant",
        "type": "default \\",
        "description": "default",
        "default": "quiet"
      },
      {
        "prop": "size",
        "type": "sm \\",
        "description": "md",
        "default": "md"
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes."
      }
    ],
    "a11y": [
      "The apply button is a real `Button` with `aria-pressed`, so selection state is announced and fully keyboard operable; it keeps the standard visible focus ring.",
      "Selected state is never conveyed by colour alone: the button label flips to `Applied` (with a check icon) and the card gains `data-selected`.",
      "The swatch strip is a single `role=\"img\"` whose label lists each hue by name, so meaning is not carried by colour alone.",
      "The prompt is readable in full via its `title` and is copied in full; the copy button uses an explicit `aria-label` and an `aria-live` \"Copied\" confirmation."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "style-picker": {
    "whenToUse": [
      "Picking visual art direction presets paired with semantic `--rx-*` color swatches."
    ],
    "whenNotToUse": [
      "When full prompt snippets need inspection — use StyleCard."
    ],
    "api": [
      {
        "prop": "options",
        "type": "StylePickerOption[]",
        "description": "Presets (id, label, description?, tone?)",
        "default": "DEFAULT_STYLE_OPTIONS"
      },
      {
        "prop": "value",
        "type": "string",
        "description": "Controlled active style id"
      },
      {
        "prop": "defaultValue",
        "type": "string",
        "description": "Initial selected style id",
        "default": "\"photographic\""
      },
      {
        "prop": "onValueChange",
        "type": "(id: string) => void",
        "description": "Fires when another style tile is chosen"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables selection across tiles",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes on radiogroup grid"
      }
    ],
    "a11y": [
      "Implements `role=\"radiogroup\"` with `role=\"radio\"` items and `aria-checked`.",
      "Each swatch maps to semantic `--rx-*` telemetry tokens (`sky`, `rose`, `violet`, `emerald`, `cyan`, `amber`, `orange`) rather than hardcoded palettes."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "style-card",
      "variant-grid"
    ]
  },
  "template-card": {
    "whenToUse": [
      "A prompt library or gallery where each template must be previewed, scanned for its variables, and adopted in one tap.",
      "Showing adoption counts (`1,284 USES`) as telemetry beside the action."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Template name in the card header (required)."
      },
      {
        "prop": "template",
        "type": "string",
        "description": "Prompt text; {name} segments are placeholder tokens (required)."
      },
      {
        "prop": "category",
        "type": "string",
        "description": "Category label rendered as a badge beside the title."
      },
      {
        "prop": "icon",
        "type": "ReactNode",
        "description": "Optional leading glyph in a muted tile."
      },
      {
        "prop": "values",
        "type": "Record<string, string>",
        "description": "Current values substituted for {name} tokens."
      },
      {
        "prop": "useCount",
        "type": "number",
        "description": "Initial adoption count, shown in dotmatrix; increments on apply.",
        "default": "0"
      },
      {
        "prop": "applied",
        "type": "boolean",
        "description": "Controlled applied state (pair with onAppliedChange)."
      },
      {
        "prop": "defaultApplied",
        "type": "boolean",
        "description": "Initial applied state when uncontrolled.",
        "default": "false"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables the Use button (an empty template disables it too).",
        "default": "false"
      },
      {
        "prop": "onUse",
        "type": "(detail) => void",
        "description": "Fired on the transition into applied with { title, template, useCount, values }."
      },
      {
        "prop": "onAppliedChange",
        "type": "(applied) => void",
        "description": "Fired on apply and un-apply."
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"compact\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes."
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Extra content between the variables row and the footer."
      }
    ],
    "a11y": [
      "The card is an `<article>` labelled by its `title` (override with `aria-label`).",
      "The Use button is a native button with `aria-pressed`; it is at least 28px tall, keyboard reachable, and carries the standard `focus-visible` ring from Button.",
      "Placeholder tokens remain readable text — values are substituted as text, never colour-only meaning; missing values are announced via their `title` and listed as `{name}` chips.",
      "Colour transitions use eased tweens and collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`)."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "badge",
      "button"
    ]
  },
  "template-gallery": {
    "whenToUse": [
      "Keep titles short and distinct — search matches titles, so similar titles are hard to tell apart.",
      "Give every template a stable `id`; selection is reported by id."
    ],
    "whenNotToUse": [
      "Don't put actions inside cards. The card is one select control; confirm or edit elsewhere.",
      "Don't rely on color alone for selection — the check mark and `aria-pressed` carry the state."
    ],
    "api": [
      {
        "prop": "templates",
        "type": "TemplateGalleryTemplate[]",
        "description": "Cards to browse. Each needs id, title, and category; description, meta, and badgeLabel are optional."
      },
      {
        "prop": "categories",
        "type": "string[]",
        "description": "Chip labels in display order. An All chip is always added.",
        "default": "derived from templates"
      },
      {
        "prop": "selectedId / defaultSelectedId",
        "type": "string",
        "description": "Controlled or initial selected template id."
      },
      {
        "prop": "onSelectedIdChange",
        "type": "(id: string) => void",
        "description": "Called when a card is activated."
      },
      {
        "prop": "onTemplateSelect",
        "type": "(template) => void",
        "description": "Called with the full template when a card is activated."
      },
      {
        "prop": "query / defaultQuery",
        "type": "string",
        "description": "Controlled or initial search text. Matches card titles, case-insensitively.",
        "default": "\"\""
      },
      {
        "prop": "onQueryChange",
        "type": "(query: string) => void",
        "description": "Called on every search change."
      },
      {
        "prop": "category / defaultCategory",
        "type": "string",
        "description": "Controlled or initial active category.",
        "default": "\"All\""
      },
      {
        "prop": "onCategoryChange",
        "type": "(category: string) => void",
        "description": "Called when a chip is activated."
      },
      {
        "prop": "searchPlaceholder / searchLabel",
        "type": "string",
        "description": "Search field placeholder and accessible label.",
        "default": "\"Search templates\""
      },
      {
        "prop": "emptyTitle / emptyDescription",
        "type": "string",
        "description": "Empty-state copy.",
        "default": "\"No templates match\" / hint copy"
      },
      {
        "prop": "clearFiltersLabel",
        "type": "string",
        "description": "Empty-state reset action label.",
        "default": "\"Clear filters\""
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes."
      }
    ],
    "a11y": [
      "Cards and category chips are native buttons with visible `focus-visible` rings; chips and cards expose `aria-pressed` so selection is announced, not just tinted.",
      "The search field carries an explicit `aria-label`; the visible `n / total` count is a polite live region that updates as filters change.",
      "The empty state is a `role=\"status\"` region with a `Clear filters` action whenever search or category is active.",
      "Keyboard only: Tab to the search field, chips, then cards; Enter or Space activates. No pointer-only gestures."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "testimonial-block": {
    "whenToUse": [
      "**Do** pass real, attributable quotes with a name and role for every card.",
      "**Do** use `list` for long quotes and `columns=\"2\"` when cards would otherwise be narrow.",
      "**Don't** use it as a carousel or marquee — for rotating quotes, use a carousel component instead."
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "testimonials",
        "type": "Testimonial[]",
        "description": "Quotes to render. Each item needs id, quote, name, and role; rating (0–5), avatarSrc, and tag are optional."
      },
      {
        "prop": "eyebrow",
        "type": "string",
        "description": "Dotmatrix label above the heading, rendered as a badge."
      },
      {
        "prop": "title",
        "type": "string",
        "description": "Section heading. The section is labelled by it unless aria-labelledby is passed."
      },
      {
        "prop": "description",
        "type": "string",
        "description": "Supporting line under the heading."
      },
      {
        "prop": "layout",
        "type": "\"grid\" \\",
        "description": "\"grid\"",
        "default": "\"list\""
      },
      {
        "prop": "columns",
        "type": "\"1\" \\",
        "description": "\"3\"",
        "default": "\"2\" \\"
      },
      {
        "prop": "highlightedId",
        "type": "string",
        "description": "id of the one testimonial to feature with a highlighted border and a \"Featured\" badge."
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Fallback content when testimonials is empty. Without testimonials or children, an empty state renders."
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes on the root section."
      }
    ],
    "a11y": [
      "The root is a `<section>` labelled by the heading (`aria-labelledby` points at the generated heading id); pass your own `aria-labelledby` to override.",
      "Quotes use `<blockquote>` inside `<figure>`, with the author row in `<figcaption>`, so assistive tech announces quote and attribution together.",
      "Star rows are `role=\"img\"` with a text label such as \"4 out of 5 stars from Priya Nair\"; the glyphs themselves are hidden. Filled stars use the phosphor `fill` weight, empty stars `light`.",
      "Avatar images are decorative (`alt=\"\"`) because the author's name is adjacent text; initials render underneath when no image is supplied or it fails."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "upscale-button": {
    "whenToUse": [
      "Triggering 2x/4x upscaling with live target pixel calculation (`sourceSize`) and simulated or controlled progress."
    ],
    "whenNotToUse": [
      "For plain non-scaling async actions — use Button with `loading`."
    ],
    "api": [
      {
        "prop": "sourceSize",
        "type": "number",
        "description": "Input pixel dimension used to calculate 2x and 4x target readouts",
        "default": "1024"
      },
      {
        "prop": "loading",
        "type": "boolean",
        "description": "Controlled loading/progress state; omit for internal simulated progress"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables button and popover scale picker",
        "default": "false"
      },
      {
        "prop": "onUpscale",
        "type": "(scale: 2 \\",
        "description": "—",
        "default": "4) => void"
      },
      {
        "prop": "label",
        "type": "string",
        "description": "Primary trigger button label",
        "default": "\"Upscale\""
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes on wrapper"
      }
    ],
    "a11y": [
      "Uses Base UI `Popover` semantics (`Escape` dismisses scale chooser, focus restores cleanly to trigger).",
      "Output dimensions compute live (`2048px`, `4096px`) in `font-dotmatrix` inside the menu options."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "generation-grid",
      "image-preview"
    ]
  },
  "variant-grid": {
    "whenToUse": [
      "Comparing seed × style intersections from one shared prompt to choose a winning aesthetic branch."
    ],
    "whenNotToUse": [
      "When each cell comes from an unrelated prompt — use GenerationGrid."
    ],
    "api": [
      {
        "prop": "seeds",
        "type": "(number \\",
        "description": "[42107, 90210, 137]",
        "default": "string)[]"
      },
      {
        "prop": "styles",
        "type": "string[]",
        "description": "Column axis style names",
        "default": "[\"Photo\", \"Anime\", \"3D\"]"
      },
      {
        "prop": "prompt",
        "type": "string",
        "description": "Shared prompt caption shown above the matrix"
      },
      {
        "prop": "selectedId",
        "type": "string \\",
        "description": "—",
        "default": "null"
      },
      {
        "prop": "defaultSelectedId",
        "type": "string \\",
        "description": "null",
        "default": "null"
      },
      {
        "prop": "onSelect",
        "type": "(cell: VariantGridCell) => void",
        "description": "Fires with { id, seed, style } when a matrix cell is clicked"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Additional classes on root container"
      }
    ],
    "a11y": [
      "Exposes structured grid cells with explicit accessible labels naming both seed and style (`aria-pressed` / active `--brand` hairline).",
      "Zero hardcoded colors or external images — cells generate crisp token-driven SVG compositions deterministically from `(seed, style)`."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "seed-control",
      "style-picker",
      "generation-card"
    ]
  },
  "video-card": {
    "whenToUse": [
      "Pass both `duration` (label) and `durationSeconds` (computation) for an honest remaining-time readout."
    ],
    "whenNotToUse": [
      "Don't use `media-card` when progress must be visible — that is this component's job."
    ],
    "api": [
      {
        "prop": "video",
        "type": "VideoItem",
        "description": "MediaItem plus progress (0–100)"
      },
      {
        "prop": "playing",
        "type": "boolean",
        "description": "Controlled play state; omit for a self-toggling card"
      },
      {
        "prop": "onPlayToggle",
        "type": "(video, playing) => void",
        "description": "Fired with the next state"
      },
      {
        "prop": "variant",
        "type": "default \\",
        "description": "default",
        "default": "quiet"
      },
      {
        "prop": "size",
        "type": "sm \\",
        "description": "default",
        "default": "default"
      }
    ],
    "a11y": [
      "Progress exposes `role=\"progressbar\"` via the composed primitive with an `aria-label` naming the video and its percentage; the same figure is printed in dotmatrix text beside the remaining time.",
      "100% swaps the percentage badge for a text `Watched` badge with a check glyph — never colour alone.",
      "When `durationSeconds` is supplied the remaining time (`mm:ss LEFT`) is computed from progress; at 0% the meta line reads `NOT STARTED`."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "video-preview": {
    "whenToUse": [
      "Previewing a generated or uploaded clip before opening the full player.",
      "Showing clip status (preview / playing / ended), duration, and format"
    ],
    "whenNotToUse": [
      "When a lightweight core primitive (`Button`, `Card`, `Select`) handles the interaction directly."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Title below the thumbnail",
        "default": "\"Generated clip preview\""
      },
      {
        "prop": "meta",
        "type": "string",
        "description": "Dotmatrix meta beside the title, e.g. MP4 · 1280×720"
      },
      {
        "prop": "badge",
        "type": "string",
        "description": "Status badge; defaults to Preview / Playing / Ended",
        "default": "derived"
      },
      {
        "prop": "posterLabel",
        "type": "string",
        "description": "Dotmatrix label on the tonal thumbnail",
        "default": "\"1280×720 · 16:9\""
      },
      {
        "prop": "duration",
        "type": "number",
        "description": "Clip length in seconds (the simulated clock)",
        "default": "96"
      },
      {
        "prop": "defaultTime",
        "type": "number",
        "description": "Initial elapsed seconds, clamped to duration",
        "default": "0"
      },
      {
        "prop": "playing / defaultPlaying",
        "type": "boolean",
        "description": "Controlled / initial playing state",
        "default": "false"
      },
      {
        "prop": "onPlayingChange",
        "type": "(playing: boolean) => void",
        "description": "Play toggle and end-of-clip events"
      },
      {
        "prop": "muted / defaultMuted",
        "type": "boolean",
        "description": "Controlled / initial muted state",
        "default": "false"
      },
      {
        "prop": "onMutedChange",
        "type": "(muted: boolean) => void",
        "description": "Mute toggle events"
      },
      {
        "prop": "onSeek",
        "type": "(seconds: number) => void",
        "description": "Fires after click or keyboard seek"
      },
      {
        "prop": "onFullscreen",
        "type": "() => void",
        "description": "Replaces the built-in requestFullscreen() attempt on the thumb"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"lg\"",
        "default": "\"md\" \\"
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes"
      }
    ],
    "a11y": [
      "The centre control is a real button labelled **Play preview** /",
      "Progress is a focusable `role=\"slider\"` (`aria-valuemin/max/now/text`",
      "Elapsed/total time is rendered in `font-dotmatrix` with tabular",
      "Playback stops at the end of the clip (`Ended` badge); pressing play"
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "button",
      "badge",
      "progress"
    ]
  },
  "video-timeline": {
    "whenToUse": [
      "Pass stable clip/track ids and second-based `start`/`end` times; keep labels short enough to read at zoom 1.",
      "Wire `onTrim`/`onPlayheadChange` if the surrounding editor must persist edits."
    ],
    "whenNotToUse": [
      "Don't nest the timeline inside another horizontal scroller, and don't expect clip dragging between tracks — this component trims and selects, it does not re-sequence."
    ],
    "api": [
      {
        "prop": "title",
        "type": "string",
        "description": "Panel heading in the transport row",
        "default": "\"Timeline\""
      },
      {
        "prop": "tracks",
        "type": "VideoTimelineTrack[]",
        "description": "Stacked lanes; each clip has id, label, start, end, optional tone/kind"
      },
      {
        "prop": "duration",
        "type": "number",
        "description": "Timeline length in seconds",
        "default": "latest clip end, else 30"
      },
      {
        "prop": "playheadTime / defaultPlayheadTime",
        "type": "number",
        "description": "Controlled / initial playhead position",
        "default": "0"
      },
      {
        "prop": "onPlayheadChange",
        "type": "(time: number) => void",
        "description": "Fires on play, scrub, skip and clip select"
      },
      {
        "prop": "selectedClipId / defaultSelectedClipId",
        "type": "string \\",
        "description": "first clip",
        "default": "null"
      },
      {
        "prop": "onClipSelect",
        "type": "(clip) => void",
        "description": "Fires with the effective (post-trim) clip"
      },
      {
        "prop": "onTrim",
        "type": "(clipId, inPoint, outPoint) => void",
        "description": "Fires when an in/out handle moves"
      },
      {
        "prop": "zoom / defaultZoom / onZoomChange",
        "type": "number",
        "description": "Timeline zoom multiplier",
        "default": "1 (range 0.5–4)"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"lg\"",
        "default": "\"md\" \\"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables transport, scrub, zoom, clips and trims",
        "default": "false"
      }
    ],
    "a11y": [
      "Playhead scrubbing is a real `Slider` (`role=\"slider\"`, arrow keys, `aria-label=\"Scrub playhead\"`); the ruler drag is a pointer enhancement mirrored by that slider.",
      "Clips are buttons with `aria-pressed` and time-range labels; clips and controls carry visible `focus-visible` rings.",
      "Playback is user-initiated only (no autoplay), the playhead transition is `motion-safe`, and reduced-motion users get no playhead tween.",
      "Ruler tick labels are `font-dotmatrix` data and are hidden from assistive tech; times are also announced by the slider and inspector readouts."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "voice-card": {
    "whenToUse": [
      "Keep language and style badges short — they wrap to a second line at 390px rather than truncating.",
      "Coordinate `playing` at the picker level so only one preview speaks at a time."
    ],
    "whenNotToUse": [
      "Don't use the card as a playback transport for real audio files; wire `onPreviewToggle` to your own player."
    ],
    "api": [
      {
        "prop": "name",
        "type": "string",
        "description": "Voice display name; initials seed the avatar fallback."
      },
      {
        "prop": "language",
        "type": "string",
        "description": "Language badge, e.g. English · US."
      },
      {
        "prop": "voiceStyle",
        "type": "string",
        "description": "Voice-style badge, e.g. Warm narrator."
      },
      {
        "prop": "sampleRate",
        "type": "string \\",
        "description": "—",
        "default": "number"
      },
      {
        "prop": "previewDuration",
        "type": "string",
        "description": "Meta suffix, rendered as 00:12 PREVIEW."
      },
      {
        "prop": "avatarSrc / avatarAlt",
        "type": "string",
        "description": "Optional avatar image over the initials fallback."
      },
      {
        "prop": "selected / defaultSelected",
        "type": "boolean",
        "description": "Selected state; draws the brand ring and the Selected button.",
        "default": "false"
      },
      {
        "prop": "playing / defaultPlaying",
        "type": "boolean",
        "description": "Speaking state; animates the bars and swaps Preview for Pause.",
        "default": "false"
      },
      {
        "prop": "onSelectionChange",
        "type": "(selected: boolean) => void",
        "description": "Fires when the Select button is pressed."
      },
      {
        "prop": "onPreviewToggle",
        "type": "(playing: boolean) => void",
        "description": "Fires when the preview button is pressed."
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables both footer buttons.",
        "default": "false"
      },
      {
        "prop": "variant",
        "type": "default \\",
        "description": "default",
        "default": "quiet"
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes."
      }
    ],
    "a11y": [
      "Both actions are native buttons with visible focus rings; the preview and select buttons expose `aria-pressed`, and the preview state is also announced through a visually hidden live status.",
      "The speaking bars are aria-hidden decoration. While playing they loop a paced opacity tween (`s02-breathe`); under `prefers-reduced-motion` the loop stops outright and the bars park flat."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "voice-picker": {
    "whenToUse": [
      "Pass stable voice `id`s from your TTS provider and keep `value` in sync via `onValueChange`.",
      "Give every voice a `language` code — it is the row's telemetry readout."
    ],
    "whenNotToUse": [
      "Don't nest a `VoicePicker` inside another voice's preview or inside a `<label>`; rows already provide their own labels.",
      "Don't use preview clicks to imply audio playback in your app — wire `onPreviewChange` to actual speech synthesis if you need sound."
    ],
    "api": [
      {
        "prop": "voices",
        "type": "VoicePickerVoice[]",
        "description": "Voices to offer (id, name, language, optional languageLabel, gender, style, tags)"
      },
      {
        "prop": "value",
        "type": "string",
        "description": "Controlled selected voice id"
      },
      {
        "prop": "defaultValue",
        "type": "string",
        "description": "Initial selection when uncontrolled",
        "default": "first voice"
      },
      {
        "prop": "onValueChange",
        "type": "(voiceId: string) => void",
        "description": "Called when the selection changes"
      },
      {
        "prop": "query / defaultQuery",
        "type": "string",
        "description": "Controlled / initial search query; filters name, language and tags",
        "default": "\"\""
      },
      {
        "prop": "onQueryChange",
        "type": "(query: string) => void",
        "description": "Called on every search change"
      },
      {
        "prop": "searchPlaceholder",
        "type": "string",
        "description": "Search field placeholder",
        "default": "\"Search voices…\""
      },
      {
        "prop": "showSearch",
        "type": "boolean",
        "description": "Hide the search field when false",
        "default": "true"
      },
      {
        "prop": "onPreviewChange",
        "type": "(voiceId: string \\",
        "description": "—",
        "default": "null) => void"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables selection, search and preview",
        "default": "false"
      },
      {
        "prop": "name",
        "type": "string",
        "description": "Radio group name"
      },
      {
        "prop": "ariaLabel",
        "type": "string",
        "description": "Accessible label for the radio group",
        "default": "\"Voices\""
      },
      {
        "prop": "emptyMessage",
        "type": "string",
        "description": "Message for an empty list or a filter with no matches",
        "default": "context default"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"quiet\""
      },
      {
        "prop": "size",
        "type": "\"sm\" \\",
        "description": "\"md\"",
        "default": "\"md\""
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes"
      }
    ],
    "a11y": [
      "Selection uses a real radio group: arrow keys move between voices, and the checked voice is exposed to assistive tech; each row label is tied to its radio.",
      "The search field is labelled “Search voices”; the empty-filter message uses `role=\"status\"`.",
      "Preview buttons are labelled per voice (`Preview {name}` / `Stop preview {name}`) and expose `aria-pressed`; the speaking bars are decorative (`aria-hidden`).",
      "Focus rings stay visible on the radio, search input and preview buttons; the speaking animation uses dotmatrix pulse bars that stop under `prefers-reduced-motion`, and all transitions collapse under reduced motion."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "waveform-editor": {
    "whenToUse": [
      "Pass a stable `data` array (module-level constant or memoised): a new array identity resets the working clip.",
      "Handle `onAction` to persist the returned bars and selection."
    ],
    "whenNotToUse": [
      "Don't use it as a playback progress bar — there is no playhead or audio element.",
      "Don't rely on the fallback clip in production; always pass real amplitude data."
    ],
    "api": [
      {
        "prop": "data",
        "type": "number[]",
        "description": "Amplitude per bar, 0–1",
        "default": "fallback clip"
      },
      {
        "prop": "duration",
        "type": "number",
        "description": "Clip length in seconds",
        "default": "12"
      },
      {
        "prop": "title",
        "type": "string",
        "description": "Heading above the waveform",
        "default": "\"Waveform editor\""
      },
      {
        "prop": "hint",
        "type": "string",
        "description": "Helper line under the title",
        "default": "drag instructions"
      },
      {
        "prop": "silenceThreshold",
        "type": "number",
        "description": "Bars below this count as silence",
        "default": "0.12"
      },
      {
        "prop": "selection",
        "type": "{ start, end } \\",
        "description": "—",
        "default": "null"
      },
      {
        "prop": "defaultSelection",
        "type": "{ start, end } \\",
        "description": "centre region",
        "default": "null"
      },
      {
        "prop": "onSelectionChange",
        "type": "(selection) => void",
        "description": "Fired on drag, nudge and edits"
      },
      {
        "prop": "zoomed / defaultZoomed",
        "type": "boolean",
        "description": "Zoom toggle state",
        "default": "false"
      },
      {
        "prop": "onZoomChange",
        "type": "(zoomed) => void",
        "description": "Fired by the zoom switch"
      },
      {
        "prop": "defaultZoomLevel",
        "type": "number",
        "description": "Zoom slider value, 1–3",
        "default": "1.75"
      },
      {
        "prop": "nudgeStep",
        "type": "number",
        "description": "Seconds per nudge press",
        "default": "two bars"
      },
      {
        "prop": "onAction",
        "type": "(action, selection, bars) => void",
        "description": "Fired after an edit action"
      },
      {
        "prop": "onTrim / onCrop / onDeleteSilence",
        "type": "(selection, bars) => void",
        "description": "Per-action callbacks"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables drag, keys and controls",
        "default": "false"
      },
      {
        "prop": "variant / size",
        "type": "cva",
        "description": "Panel chrome and waveform height",
        "default": "default / default"
      }
    ],
    "a11y": [
      "The waveform surface is a focusable group. Dragging selects with a pointer; the **IN/OUT nudge buttons** are the keyboard fallback and move each edge by `nudgeStep`.",
      "On the focused surface, `←` / `→` move the whole selection and `Shift + ←` / `→` resize the out point.",
      "In/out times and the selected duration are announced through an `aria-live=\"polite\"` dotmatrix readout, and every edit action writes a short confirmation line.",
      "Zoom is a real switch plus a labelled slider; both are disabled while the editor is disabled."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
  "widget-block": {
    "whenToUse": [
      "Keep `meta` short telemetry (\"UPDATED 08:42 · LIVE\") in dotmatrix.",
      "Drive `status`/`meta` from the same state your menu actions mutate."
    ],
    "whenNotToUse": [
      "Don't nest cards inside the content slot; put flat content in it.",
      "Don't use it as an editable builder row — that is `block-card`'s job."
    ],
    "api": [
      {
        "prop": "title",
        "type": "ReactNode",
        "description": "Widget name in the header"
      },
      {
        "prop": "subtitle",
        "type": "ReactNode",
        "description": "Secondary line under the title"
      },
      {
        "prop": "icon",
        "type": "ReactNode",
        "description": "Glyph inside the header icon tile (decorative)"
      },
      {
        "prop": "status",
        "type": "\"live\" \\",
        "description": "\"warn\" \\",
        "default": "\"ok\" \\"
      },
      {
        "prop": "statusLabel",
        "type": "string",
        "description": "Badge label next to the dot"
      },
      {
        "prop": "actions",
        "type": "WidgetBlockAction[]",
        "description": "Overflow menu rows; menu renders only when non-empty"
      },
      {
        "prop": "onAction",
        "type": "(id, action) => void",
        "description": "Fired when a menu row is chosen"
      },
      {
        "prop": "menuLabel",
        "type": "string",
        "description": "Accessible name for the overflow trigger",
        "default": "\"<title> actions\""
      },
      {
        "prop": "meta",
        "type": "ReactNode",
        "description": "Footer meta line (dotmatrix) under a hairline"
      },
      {
        "prop": "disabled",
        "type": "boolean",
        "description": "Disables the overflow trigger"
      },
      {
        "prop": "variant",
        "type": "\"default\" \\",
        "description": "\"default\"",
        "default": "\"muted\""
      },
      {
        "prop": "size",
        "type": "\"compact\" \\",
        "description": "\"wide\"",
        "default": "\"default\" \\"
      },
      {
        "prop": "children",
        "type": "ReactNode",
        "description": "Content slot"
      },
      {
        "prop": "className",
        "type": "string",
        "description": "Merged after the component classes"
      }
    ],
    "a11y": [
      "The overflow trigger is a real button with an accessible name derived from",
      "A status without a `statusLabel` still exposes the status word via",
      "The live dot pulses only until `prefers-reduced-motion`, and all",
      "Focus rings stay visible on the trigger (`focus-visible:ring-ring/50`)."
    ],
    "motion": [
      "Eased cubic-bezier surface & highlight transitions (--ease-snappy / --ease-smooth); zero physics springs.",
      "Honors prefers-reduced-motion across animated previews and state reveals."
    ],
    "responsive": [
      "Stacks controls cleanly below `sm` so dense toolbars and grids remain usable at 390px without horizontal overflow."
    ],
    "related": [
      "generation-card",
      "prompt-gallery"
    ]
  },
}
