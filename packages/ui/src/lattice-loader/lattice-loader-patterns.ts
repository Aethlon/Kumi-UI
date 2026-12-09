import type { LatticeGridSize, LatticePattern } from "./lattice-loader.types"

function spiralOrderMatrix(n: number): number[][] {
  const mat = Array.from({ length: n }, () => Array<number>(n).fill(0))
  let top = 0
  let bottom = n - 1
  let left = 0
  let right = n - 1
  let step = 0

  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c += 1) mat[top][c] = step++
    top += 1
    for (let r = top; r <= bottom; r += 1) mat[r][right] = step++
    right -= 1
    if (top <= bottom) {
      for (let c = right; c >= left; c -= 1) mat[bottom][c] = step++
      bottom -= 1
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r -= 1) mat[r][left] = step++
      left += 1
    }
  }
  return mat
}

/**
 * Returns a normalized [0..1] phase offset per cell (length grid * grid)
 * so every lattice size (3x3, 4x4, 5x5) sweeps rhythmically without hardcoding.
 */
export function computeLatticePhases(
  grid: LatticeGridSize,
  pattern: LatticePattern,
): number[] {
  const total = grid * grid
  const maxIdx = Math.max(1, grid - 1)
  const center = maxIdx / 2
  const spiral = pattern === "spiral" ? spiralOrderMatrix(grid) : null
  const out: number[] = []

  for (let r = 0; r < grid; r += 1) {
    for (let c = 0; c < grid; c += 1) {
      let phase = 0
      if (pattern === "diagonal") {
        phase = (r + c) / (maxIdx * 2)
      } else if (pattern === "wave") {
        phase = (c + r * 0.35) / (grid + 1)
      } else if (pattern === "spiral" && spiral) {
        phase = spiral[r][c] / Math.max(1, total - 1)
      } else if (pattern === "ripple") {
        const dist = Math.hypot(r - center, c - center)
        const maxDist = Math.max(0.01, Math.hypot(center, center))
        phase = dist / maxDist
      } else if (pattern === "snake") {
        const idx = r % 2 === 0 ? r * grid + c : r * grid + (maxIdx - c)
        phase = idx / Math.max(1, total - 1)
      } else if (pattern === "corners") {
        const edgeDist = Math.min(r, maxIdx - r, c, maxIdx - c)
        phase = edgeDist / Math.max(1, Math.floor(grid / 2))
      } else if (pattern === "pulse") {
        phase = ((r + c) % 2) * 0.5
      }
      out.push(phase)
    }
  }
  return out
}
