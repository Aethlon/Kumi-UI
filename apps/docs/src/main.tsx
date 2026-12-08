import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { MotionConfig } from "motion/react"
import "./index.css"
import { ThemeProvider } from "@kumi/ui/theme"
import App from "./App.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <>
          <div className="fixed inset-0 z-0 bg-grain opacity-[0.02] pointer-events-none" />
          <App />
        </>
      </ThemeProvider>
    </MotionConfig>
  </StrictMode>,
)
