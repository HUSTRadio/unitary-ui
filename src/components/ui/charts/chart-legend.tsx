"use client";

// Tremor Raw · 共用图例，改编自 github.com/tremorlabs/tremor（Apache-2.0，© Tremor contributors）。
import React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { useI18n } from "@/lib/i18n"
import { animateScroll, inlineScrollLeft, inlineScrollPosition, type ScrollAnimation } from "@/lib/scroll-animation"
import { cn } from "@/lib/utils"
import { type AvailableChartColorsKeys, getColorClassName } from "./chart-colors"
import { useOnWindowResize } from "./use-on-window-resize"

type Direction = "left" | "right"

function ScrollButton({ direction, disabled, onMove }: {
  direction: Direction
  disabled: boolean
  onMove: (direction: Direction) => void
}) {
  const { t } = useI18n()
  const Icon = direction === "left" ? ChevronLeft : ChevronRight
  const [pressed, setPressed] = React.useState(false)

  React.useEffect(() => {
    if (!pressed) return
    if (disabled) {
      setPressed(false)
      return
    }
    const interval = setInterval(() => onMove(direction), 300)
    return () => clearInterval(interval)
  }, [pressed, disabled, direction, onMove])

  return (
    <button
      type="button"
      aria-label={direction === "left" ? t("Scroll left") : t("Scroll right")}
      disabled={disabled}
      className="focus-ring inline-flex size-6 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition hover:bg-gray-alpha-200 hover:text-foreground disabled:cursor-not-allowed disabled:text-muted-foreground/60"
      onClick={(event) => {
        event.stopPropagation()
        onMove(direction)
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onBlur={() => setPressed(false)}
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  )
}

interface ChartLegendProps {
  payload?: { value: string; type?: string }[]
  categoryColors: Map<string, AvailableChartColorsKeys>
  lineColors?: Map<string, AvailableChartColorsKeys>
  onHeightChange: (height: number) => void
  activeLegend?: string
  onCategoryClick?: (name: string) => void
  enableLegendSlider: boolean
  legendPosition: "left" | "center" | "right"
  yAxisWidth: number
  paddingRight?: number
}

// Recharts 会复制 content 元素并注入 payload。用稳定的组件类型，切换系列时才能保留键盘焦点。
// Recharts clones the content element with its payload. A stable type keeps focus on selection.
export function ChartLegend({
  payload = [],
  categoryColors,
  lineColors,
  onHeightChange,
  activeLegend,
  onCategoryClick,
  enableLegendSlider,
  legendPosition,
  yAxisWidth,
  paddingRight,
}: ChartLegendProps) {
  const legend = React.useRef<HTMLDivElement>(null)
  const list = React.useRef<HTMLOListElement>(null)
  const animation = React.useRef<ScrollAnimation | null>(null)
  const [scroll, setScroll] = React.useState({ left: false, right: false })

  const checkScroll = React.useCallback(() => {
    const element = list.current
    if (!element) return
    const position = inlineScrollPosition(element)
    const left = position > 0.5
    const right = element.scrollWidth - element.clientWidth - position > 0.5
    setScroll(previous => previous.left === left && previous.right === right ? previous : { left, right })
  }, [])

  useOnWindowResize(() => {
    const height = legend.current?.clientHeight
    onHeightChange(height ? height + 15 : 60)
    if (enableLegendSlider) checkScroll()
  })
  React.useEffect(() => () => animation.current?.cancel(), [enableLegendSlider])

  const move = React.useCallback((direction: Direction) => {
    const element = list.current
    if (!element) return
    const distance = direction === "left" ? -element.clientWidth : element.clientWidth
    animation.current = animateScroll(element, {
      destination: { left: inlineScrollLeft(element, inlineScrollPosition(element) + distance) },
      onUpdate: checkScroll,
      onFinish: checkScroll,
    })
  }, [checkScroll])

  const scrollable = enableLegendSlider && (scroll.left || scroll.right)
  return (
    <div
      ref={legend}
      style={{ paddingLeft: legendPosition === "left" && yAxisWidth ? yAxisWidth - 8 : 0, paddingRight }}
      className={cn(
        "flex items-center",
        legendPosition === "center" && "justify-center",
        legendPosition === "left" && "justify-start",
        legendPosition === "right" && "justify-end",
      )}
    >
      <ol
        ref={list}
        tabIndex={scrollable && !onCategoryClick ? 0 : undefined}
        onScroll={enableLegendSlider ? checkScroll : undefined}
        onKeyDown={event => {
          if (!scrollable || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return
          if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
          event.preventDefault()
          event.stopPropagation()
          const element = event.currentTarget
          const rtl = element.ownerDocument.defaultView?.getComputedStyle(element).direction === "rtl"
          const previous = (event.key === "ArrowLeft") !== rtl
          if (!onCategoryClick) {
            move(previous ? "left" : "right")
            return
          }
          const buttons = Array.from(element.querySelectorAll("button"))
          const index = buttons.findIndex(button => button === event.target)
          if (index !== -1) buttons[index + (previous ? -1 : 1)]?.focus()
        }}
        className={cn(
          "flex min-w-0 items-center",
          enableLegendSlider
            ? "focus-ring overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "flex-wrap",
        )}
      >
        {payload.filter(entry => entry.type !== "none").map(({ value: name, type }) => {
          const bar = type === "rect"
          const color = (bar ? categoryColors : lineColors ?? categoryColors).get(name) ?? "gray"
          const content = (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  "shrink-0",
                  bar ? "size-2 rounded-xs" : "h-[3px] w-3.5 rounded-full",
                  getColorClassName(color, "bg"),
                  activeLegend && activeLegend !== name && "opacity-40",
                )}
              />
              <span className="truncate">{name}</span>
            </>
          )
          return (
            <li
              key={`${type}-${name}`}
              className={cn(
                "flex items-center gap-1.5 text-copy-13 whitespace-nowrap text-muted-foreground",
                enableLegendSlider ? "shrink-0" : "min-w-0",
                onCategoryClick ? "p-1" : "px-2 py-1",
              )}
            >
              {onCategoryClick ? (
                <button
                  type="button"
                  aria-pressed={activeLegend === name}
                  className="focus-ring flex min-h-6 min-w-0 cursor-pointer items-center gap-1.5 rounded-sm px-1 transition hover:bg-gray-alpha-200 hover:text-foreground aria-pressed:text-foreground aria-pressed:underline aria-pressed:underline-offset-2"
                  onFocus={event => {
                    if (!scrollable) return
                    animation.current?.cancel()
                    // Native focus can leave a partially visible label clipped. Include the ring's padding.
                    event.currentTarget.parentElement?.scrollIntoView?.({ block: "nearest", inline: "nearest", behavior: "instant" })
                  }}
                  onClick={event => {
                    event.stopPropagation()
                    onCategoryClick(name)
                  }}
                >
                  {content}
                </button>
              ) : content}
            </li>
          )
        })}
      </ol>
      {scrollable && (
        <div className="flex shrink-0 p-1">
          <ScrollButton direction="left" onMove={move} disabled={!scroll.left} />
          <ScrollButton direction="right" onMove={move} disabled={!scroll.right} />
        </div>
      )}
    </div>
  )
}
