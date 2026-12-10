# Image Composer

Image Composer keeps the images being edited visible as matte thumbnails above the prompt. Each preview names its file and size and can be removed; Add image either delegates to the owner (`onAddImage`) or cycles an internal pool.

## Installation

```bash
npx shadcn@latest add @kumi/image-composer
```

## Usage

```tsx
<ImageComposer images={images} onImagesChange={setImages} onSubmit={(p) => edit(p)} />
```

## API

- `images` / `defaultImages` / `imagePool` / `onImagesChange` — preview state.
- `onAddImage` — when set, the Add button delegates to the owner.
- `onSubmit` — receives `{ text, images }`.
- Each image: `{ id, name, meta?, src?, alt? }`; omit `src` for an icon tile.
- `value` / `defaultValue` / `onValueChange` / `placeholder` / `disabled`.
- `className`, `id`.

## Accessibility

Every control is labelled, focus rings use `focus-visible:ring-ring/50`, and
removal buttons name the item they remove. Motion is eased tweens only and
collapses under `prefers-reduced-motion`. Previews wrap safely at 390px.

## Motion

- Previews stagger in with `s02-list-in`; the footer count pops on change and is a polite live region.
- The Add image control keeps a 44px touch target (`max-sm:min-h-11`); overlay remove buttons keep their 24px visual but pad the hit area to 44px with a pseudo-element.
- Every transition collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep prompt text specific to the attached media.
- Don't use broken image URLs as `src`; omit `src` to render a matte tile.
