import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { ThemeProvider } from "@kumi/ui/theme"

import App from "./App"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark">
      <App />
    </ThemeProvider>
  </StrictMode>,
)