import type * as React from "react"

export interface ItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
}

export interface ItemIconProps {
  children?: React.ReactNode
  className?: string
}

export interface ItemContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
}

export interface ItemTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
}

export interface ItemDescriptionProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
}

export interface ItemMetaProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode
}

export interface ItemActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
}
