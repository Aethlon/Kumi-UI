export interface ComposerImage {
  id: string
  name: string
  /** Optional dotmatrix size label, e.g. "1.2 MB". */
  meta?: string
  /** Optional image URL. Omit to render a matte icon tile. */
  src?: string
  alt?: string
}

export interface ImageComposerPayload {
  text: string
  images: ComposerImage[]
}

export interface ImageComposerProps {
  value?: string
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  /** Controlled images; omit for internal state seeded by `defaultImages`. */
  images?: ComposerImage[]
  defaultImages?: ComposerImage[]
  /** Candidate images the Add image button cycles through when uncontrolled. */
  imagePool?: ComposerImage[]
  onValueChange?: (value: string) => void
  onImagesChange?: (images: ComposerImage[]) => void
  /** When set, Add image delegates to the owner instead of cycling the pool. */
  onAddImage?: () => void
  /** Fires with prompt text and current images. */
  onSubmit?: (payload: ImageComposerPayload) => void
  className?: string
  id?: string
}
