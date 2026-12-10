import type * as React from "react"

export interface DashboardLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Sidebar slot rendered as a complementary landmark. */
  sidebar?: React.ReactNode
  /** Header slot rendered above main (usually a top bar). */
  header?: React.ReactNode
  /** Footer slot rendered below main inside the content column. */
  footer?: React.ReactNode
  /** Controlled sidebar visibility. */
  sidebarOpen?: boolean
  /** Uncontrolled initial sidebar visibility. @default true */
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  /** Render the built-in sidebar toggle toolbar row. @default false */
  showSidebarToggle?: boolean
  /** Accessible name for the sidebar landmark. @default "Sidebar" */
  sidebarLabel?: string
  /** Make the header wrapper sticky. @default false */
  headerSticky?: boolean
  /** Main content. */
  children?: React.ReactNode
}
