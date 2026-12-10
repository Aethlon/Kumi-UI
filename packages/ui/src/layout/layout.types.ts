import type * as React from "react"

export interface LayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Top region (`<header>`), rendered above everything else. */
  header?: React.ReactNode
  /**
   * Side region (`<aside>`). With `arrangement="sidebar-right"` it renders
   * after the main column; otherwise before it. Hidden when omitted.
   */
  sidebar?: React.ReactNode
  /** Trailing region (`<aside>`) rendered after the main column. */
  aside?: React.ReactNode
  /** Bottom region (`<footer>`), rendered below everything else. */
  footer?: React.ReactNode
  /** Main column content (`<main>`). */
  children?: React.ReactNode
}
