import type { ComponentType } from "react"

import {
  Auth01Page,
  Auth02Page,
  Auth03Page,
  Auth04Page,
  Auth05Page,
  Auth06Page,
} from "./pages/AuthPages"
import { RequestPage } from "./pages/RequestPage"
import { Workspace01Page } from "./pages/WorkspacePages"

/*
 * Full-page screens assembled from shipped components. One entry per page;
 * the viewer routes "pages/<slug>" to its Component and the sidebar nests
 * them under their family.
 */

export interface DocsPageEntry {
  slug: string
  title: string
  description: string
  family: string
  Component: ComponentType
}

export const PAGES_CATALOG: DocsPageEntry[] = [
  {
    slug: "auth",
    title: "Auth 01 · Centered",
    family: "Auth",
    description: "Three views in one card: sign in, create account, reset password.",
    Component: Auth01Page,
  },
  {
    slug: "auth-02",
    title: "Auth 02 · Split",
    family: "Auth",
    description: "Form on the left, product telemetry on the right.",
    Component: Auth02Page,
  },
  {
    slug: "auth-03",
    title: "Auth 03 · Magic link",
    family: "Auth",
    description: "Passwordless email link with a sent confirmation.",
    Component: Auth03Page,
  },
  {
    slug: "auth-04",
    title: "Auth 04 · Providers",
    family: "Auth",
    description: "Social and SSO first, email as the fallback.",
    Component: Auth04Page,
  },
  {
    slug: "auth-05",
    title: "Auth 05 · Two-step",
    family: "Auth",
    description: "Six-digit code, resend timer, trust this device.",
    Component: Auth05Page,
  },
  {
    slug: "auth-06",
    title: "Auth 06 · Invite",
    family: "Auth",
    description: "Workspace invite with accept and decline states.",
    Component: Auth06Page,
  },
  {
    slug: "workspace",
    title: "Workspace 01 · App shell",
    family: "Workspace",
    description: "Sidebar, breadcrumb, KPI cards and a live fetch table.",
    Component: Workspace01Page,
  },
  {
    slug: "request",
    title: "Request a component",
    family: "Requests",
    description:
      "New component, enhancement or bug — build a prefilled GitHub issue from a short form.",
    Component: RequestPage,
  },
]

export const PAGE_BY_SLUG = new Map(PAGES_CATALOG.map((page) => [page.slug, page]))

export const PAGE_FAMILIES: string[] = [...new Set(PAGES_CATALOG.map((page) => page.family))]
