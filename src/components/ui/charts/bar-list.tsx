"use client";

// Tremor Raw · BarList [v1.0.0] —— 源码内置自 github.com/tremorlabs/tremor（Apache-2.0，© Tremor contributors）
// 本地适配：cn 工具、focus-ring 项目惯例、语义 token（text-foreground、hover:bg-gray-alpha-200）、
// 排版类（text-copy-14）、动效时长 token 化（duration-800 → --uni-duration-slower）、
// 移除 tremor-id 标记；仅为非负有限数绘制条形。

import React from "react"

import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { isNonNegativeFinite } from "./chart-utils"

type Bar<T> = T & {
  key?: string
  href?: string
  value: number
  name: string
}

export interface BarListProps<T = unknown>
  extends React.HTMLAttributes<HTMLDivElement> {
  data: Bar<T>[]
  valueFormatter?: (value: number) => string
  showAnimation?: boolean
  onValueChange?: (payload: Bar<T>) => void
  sortOrder?: "ascending" | "descending" | "none"
}

function BarListInner<T>(
  {
    data = [],
    valueFormatter = (value) => value.toString(),
    showAnimation = false,
    onValueChange,
    sortOrder = "descending",
    className,
    ...props
  }: BarListProps<T>,
  forwardedRef: React.ForwardedRef<HTMLDivElement>,
) {
  const { t } = useI18n()
  const valueId = React.useId()
  const Component = onValueChange ? "button" : "div"
  const sortedData = React.useMemo(() => {
    if (!data.every(item => isNonNegativeFinite(item.value))) return null
    if (sortOrder === "none") {
      return data
    }
    return [...data].sort((a, b) => {
      return sortOrder === "ascending" ? a.value - b.value : b.value - a.value
    })
  }, [data, sortOrder])

  if (!sortedData?.length) {
    return (
      <div ref={forwardedRef} data-slot="bar-list" role="status" className={className} {...props}>
        {sortedData ? t("No data") : t("Values must be finite and non-negative")}
      </div>
    )
  }

  const maxValue = sortedData.reduce((max, item) => Math.max(max, item.value), 0)
  return (
    <div
      ref={forwardedRef}
      data-slot="bar-list"
      className={cn("grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1.5", className)}
      {...props}
    >
      {sortedData.map((item, index) => {
        const description = `${valueId}-${index}`
        const width = item.value === 0 ? 0 : Math.max((item.value / maxValue) * 100, 2)
        return (
          <React.Fragment key={item.key ?? item.name}>
            <div className="relative flex min-w-0 items-center">
              <Component
                type={onValueChange ? "button" : undefined}
                aria-label={onValueChange && item.href ? item.name : undefined}
                aria-describedby={onValueChange ? description : undefined}
                onClick={onValueChange ? () => onValueChange(item) : undefined}
                className={cn(
                  "group flex h-8 w-full items-center rounded-sm",
                  onValueChange && "focus-ring cursor-pointer hover:bg-gray-alpha-200",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-full rounded-sm bg-blue-200 transition-all dark:bg-blue-900",
                    onValueChange && "group-hover:bg-blue-300 dark:group-hover:bg-blue-800",
                    showAnimation && "duration-(--uni-duration-slower)",
                  )}
                  style={{ width: `${width}%` }}
                />
                {!item.href && (
                  <span className="absolute inset-x-2 truncate text-left text-copy-14 text-foreground">
                    {item.name}
                  </span>
                )}
              </Component>
              {item.href && (
                <a
                  href={item.href}
                  aria-describedby={description}
                  className="focus-ring absolute left-2 max-w-full truncate rounded-sm pr-2 text-copy-14 text-foreground hover:underline hover:underline-offset-2"
                  target="_blank"
                  rel="noreferrer"
                  onClick={event => event.stopPropagation()}
                >
                  {item.name}
                </a>
              )}
            </div>
            <p id={description} className="truncate text-right text-copy-14 leading-none text-foreground">
              {valueFormatter(item.value)}
            </p>
          </React.Fragment>
        )
      })}
    </div>
  )
}

BarListInner.displayName = "BarList"

const BarList = React.forwardRef(BarListInner) as <T>(
  p: BarListProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => ReturnType<typeof BarListInner>

export { BarList }
