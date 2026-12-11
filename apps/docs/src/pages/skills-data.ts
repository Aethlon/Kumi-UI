/**
 * Frontend agent skills for React, Next.js and web apps. `install`
 * carries the `npx skills add ...` command where one is available.
 */

export interface SkillDomain {
  slug: string
  title: string
  blurb: string
  count: number
}

export const SKILL_DOMAINS: SkillDomain[] = [
  { slug: "frontend", title: "Frontend", blurb: "React, Next.js & web apps", count: 31 },
]

export interface SkillEntry {
  name: string
  description: string
  domain: string
  install?: string
}

export const SKILLS: SkillEntry[] = [
  { name: "react-best-practices", description: "Vercel's impact-ranked React/Next.js performance rules (waterfalls, bundle size, re-renders).", domain: "frontend", install: "npx skills add vercel-labs/agent-skills --skill react-best-practices" },
  { name: "composition-patterns", description: "Refactors components into compound components to avoid boolean-prop sprawl.", domain: "frontend", install: "npx skills add vercel-labs/agent-skills --skill composition-patterns" },
  { name: "web-quality-skills", description: "Optimizes web quality using Lighthouse and Core Web Vitals.", domain: "frontend", install: "npx skills add addyosmani/web-quality-skills" },
  { name: "modern-web-guidance", description: "Chrome team guidance on performance, accessibility, responsive UI and browser capabilities.", domain: "frontend", install: "npx skills add GoogleChrome/modern-web-guidance" },
  { name: "next.js skills (cache components)", description: "Next.js Cache Components and Partial Prerendering guidance; moved from vercel-labs/next-skills.", domain: "frontend", install: "npx skills add vercel/next.js --skill skills" },
  { name: "nextjs-app-router-patterns", description: "Next.js 14+ App Router, Server Components and streaming.", domain: "frontend", install: "npx skills add wshobson/agents --skill nextjs-app-router-patterns" },
  { name: "react-state-management", description: "State management with Zustand, Jotai and React Query.", domain: "frontend", install: "npx skills add wshobson/agents --skill react-state-management" },
  { name: "tailwind-design-system", description: "Design systems with Tailwind CSS and component libraries.", domain: "frontend", install: "npx skills add wshobson/agents --skill tailwind-design-system" },
  { name: "responsive-design", description: "Fluid layouts with CSS Grid, Flexbox and container queries.", domain: "frontend", install: "npx skills add wshobson/agents --skill responsive-design" },
  { name: "accessibility-compliance", description: "WCAG 2.1/2.2 compliance with ARIA and keyboard navigation.", domain: "frontend", install: "npx skills add wshobson/agents --skill accessibility-compliance" },
  { name: "tailwind-v4-shadcn", description: "Tailwind v4 + shadcn/ui setup, CSS variables, dark mode and v3 to v4 migration fixes.", domain: "frontend" },
  { name: "shadcn (official skill)", description: "shadcn/ui CLI usage, registry, component patterns and Tailwind v4 rules.", domain: "frontend", install: "npx skills add shadcn-ui/ui --skill SKILL.md" },
  { name: "nextjs-shadcn", description: "Next.js App Router UI with shadcn/ui on Radix and Tailwind v4.", domain: "frontend", install: "npx skills add fusengine/agents --skill SKILL.md" },
  { name: "vue-skills", description: "Agent skills for Vue 3 development.", domain: "frontend", install: "npx skills add hyf0/vue-skills" },
  { name: "nuxt-skills", description: "Vue, Nuxt and NuxtHub skills.", domain: "frontend", install: "npx skills add onmax/nuxt-skills" },
  { name: "VueUse Skills", description: "Skills for Vue, Nuxt, Vite, Pinia and VueUse.", domain: "frontend", install: "npx skills add vueuse/skills" },
  { name: "Angular Skills (official)", description: "Angular setup, architecture, components, routing, SSR, forms and testing.", domain: "frontend", install: "npx skills add angular/skills" },
  { name: "angular-skills (analogjs)", description: "Agent skills for Angular developers.", domain: "frontend", install: "npx skills add analogjs/angular-skills" },
  { name: "Expo-Skills", description: "Skills for Expo projects and Expo Application Services.", domain: "frontend", install: "npx skills add expo/skills" },
  { name: "callstackincubator agent-skills", description: "Agent-optimized React Native skills.", domain: "frontend", install: "npx skills add callstackincubator/agent-skills" },
  { name: "Flutter Agent Skills", description: "Happy-path Flutter app development workflows.", domain: "frontend", install: "npx skills add flutter/skills" },
  { name: "SwiftUI-Agent-Skill", description: "SwiftUI best practices for Claude Code and Codex.", domain: "frontend", install: "npx skills add twostraws/SwiftUI-Agent-Skill" },
  { name: "WordPress agent-skills", description: "Blocks, themes, plugins and best practices for WordPress.", domain: "frontend", install: "npx skills add WordPress/agent-skills" },
  { name: "threejs-skills", description: "Three.js skill files for 3D elements and interactive experiences.", domain: "frontend", install: "npx skills add CloudAI-X/threejs-skills" },
  { name: "webapp-testing", description: "Playwright-based testing of local web apps with screenshots and browser logs.", domain: "frontend", install: "npx skills add anthropics/skills --skill webapp-testing" },
  { name: "design-taste-frontend", description: "Taste rules that stop AI from writing generic frontend code.", domain: "frontend" },
  { name: "web-artifacts-builder", description: "Builds multi-component HTML artifacts with React, Tailwind and shadcn/ui.", domain: "frontend", install: "npx skills add anthropics/skills --skill web-artifacts-builder" },
  { name: "react-native-guidelines", description: "React Native performance and best-practice rules.", domain: "frontend", install: "npx skills add vercel-labs/agent-skills --skill react-native-guidelines" },
  { name: "typescript-advanced-types", description: "Reusable, type-safe TypeScript: generics, conditional and mapped types.", domain: "frontend" },
  { name: "modern-javascript-patterns", description: "ES6+ patterns: async/await, destructuring, modules, functional style.", domain: "frontend", install: "npx skills add wshobson/agents --skill modern-javascript-patterns" },
  { name: "react-native-architecture", description: "React Native / Expo architecture, navigation and native modules.", domain: "frontend", install: "npx skills add wshobson/agents --skill react-native-architecture" },
]
